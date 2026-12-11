import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

interface User {
  id: number
  name: string
}

interface UserDetail extends User {
  age: number
  email: string
  country: { name: string }
  roles: { name: string }[]
}

const INITIAL_FORM = {
  nombre: '',
  age: '',
  email: '',
  password: '',
  countryId: '1',
}

export function UserList({ token, onUnauthorized }: { token: string; onUnauthorized: () => void }) {
  const [users, setUsers] = useState<User[]>([])
  const [error, setError] = useState<string | null>(null)
  const [me, setMe] = useState<UserDetail | null>(null)
  const [selectId, setSelectId] = useState<number | null>(null)
  const [selectUser, setSelectUser] = useState<UserDetail | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [formError, setFormError] = useState<string | null>(null)
  const [formData, setFormData] = useState({ ...INITIAL_FORM })
  const [soloMayores, setSoloMayores] = useState<boolean>(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/user`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(async (response) => {
      if (response.status === 401) {
        onUnauthorized()
        return
      }
      const data = await response.json()
      if (!response.ok) {
        setError(data.detail)
        return
      }
      setUsers(data)
    }).finally(() => setLoading(false))
  }, [token, onUnauthorized])

  useEffect(() => {
    async function cargarMe() {
      const headers = { Authorization: `Bearer ${token}` }
      const api = import.meta.env.VITE_API_URL

      const idResponse = await fetch(`${api}/user/me/id`, { headers })
      if (idResponse.status === 401) {
        onUnauthorized()
        return
      }
      const { id } = await idResponse.json()

      const userResponse = await fetch(`${api}/user/${id}`, { headers })
      if (userResponse.status === 401) {
        onUnauthorized()
        return
      }
      setMe(await userResponse.json())
    }

    cargarMe()
  }, [token, onUnauthorized])

  useEffect(() => {
    if (selectId === null) return

    const headers = { Authorization: `Bearer ${token}` }
    const api = import.meta.env.VITE_API_URL

    fetch(`${api}/user/${selectId}`, { headers })
      .then((response) => {
        if (response.status === 401) {
          onUnauthorized()
          return null
        }
        return response.json()
      })
      .then((user) => {
        if (user) setSelectUser(user)
      })
  }, [token, selectId, onUnauthorized])

  function buscar() {
    if (searchTerm.trim() === '') return

    setLoading(true)
    setError(null)
    setSelectId(null)
    setSelectUser(null)

    const url = `${import.meta.env.VITE_API_URL}/user/search/${encodeURIComponent(searchTerm.trim())}`

    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (response) => {
        if (response.status === 401) {
          onUnauthorized()
          return
        }
        const data = await response.json()
        if (!response.ok) {
          setError(data.detail)
          return
        }
        setUsers(data)
      })
      .finally(() => setLoading(false))
  }

  function limpiar() {
    setSoloMayores(false)
    setSearchTerm('')
    setSelectId(null)
    setSelectUser(null)
    setLoading(true)
    setError(null)
    fetch(`${import.meta.env.VITE_API_URL}/user`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(async (response) => {
      if (response.status === 401) {
        onUnauthorized()
        return
      }
      const data = await response.json()
      if (!response.ok) {
        setError(data.detail)
        return
      }
      setUsers(data)
    }).finally(() => setLoading(false))
  }

  function alternarMayores() {
    const next = !soloMayores

    const url = next
      ? `${import.meta.env.VITE_API_URL}/user_mayores`
      : `${import.meta.env.VITE_API_URL}/user`

    setSoloMayores(next)
    setLoading(true)
    setError(null)
    setSelectId(null)
    setSelectUser(null)

    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (response) => {
        if (response.status === 401) {
          onUnauthorized()
          return
        }
        const data = await response.json()
        if (!response.ok) {
          setError(data.detail)
          return
        }
        setUsers(data)
      })
      .finally(() => setLoading(false))
  }

  function eliminarUsuario(id: number) {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) return

    setLoading(true)
    setDeleteError(null)

    fetch(`${import.meta.env.VITE_API_URL}/user/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        if (response.status === 401) {
          onUnauthorized()
          return
        }
        if (!response.ok) {
          const data = await response.json()
          setDeleteError(data.detail)
          return
        }
        setUsers((prev) => prev.filter((user) => user.id !== id))
        if (selectId === id) {
          setSelectId(null)
          setSelectUser(null)
        }
      })
      .catch(() => setDeleteError('Error al eliminar el usuario.'))
      .finally(() => setLoading(false))
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormError(null)

    if (!formData.nombre || !formData.age || !formData.email || !formData.password || !formData.countryId) {
      setFormError('Todos los campos son obligatorios.')
      return
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.nombre,
          age: Number(formData.age),
          email: formData.email,
          password: formData.password,
          country_id: Number(formData.countryId),
        }),
      })
      if (response.status === 401) {
        onUnauthorized()
        return
      }

      if (!response.ok) {
        const contentType = response.headers.get('content-type') ?? ''
        const data = contentType.includes('application/json') ? await response.json() : null
        const detail = typeof data?.detail === 'string' ? data.detail : null

        setFormError(
          detail ??
            (response.status === 500
              ? 'No se pudo crear el usuario. Revisá que el email no esté ya registrado.'
              : `No se pudo crear el usuario (${response.status}).`),
        )
        return
      }

      const data = await response.json()

      // Si estamos viendo "Solo mayores", no agregamos un menor recién creado.
      if (!soloMayores || Number(formData.age) >= 18) {
        setUsers((prev) => [...prev, { id: data.id, name: formData.nombre }])
      }
      setFormData({ ...INITIAL_FORM })
    } catch {
      setFormError('Error al registrar el usuario.')
    }
  }

  if (error) return <p className="error">{error}</p>

  return (
    <section>
      {me && <h2>Hola, {me.name} ({me.roles.map((rol) => rol.name).join(', ')})</h2>}

      <form className="user-form" onSubmit={handleSubmit}>
        <input
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Nombre"
          required
        />
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
          placeholder="Edad"
          required
        />
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Contraseña"
          minLength={4}
          required
        />
        <select name="countryId" value={formData.countryId} onChange={handleChange} required>
          <option value="1">Argentina</option>
          <option value="2">Brasil</option>
        </select>
        <button type="submit">Registrar</button>
        {formError && <p className="error">{formError}</p>}
      </form>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar usuario por nombre"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={buscar}>Buscar</button>
        <button onClick={limpiar}>Limpiar</button>
        <button onClick={alternarMayores}>
          {soloMayores ? 'Todos' : 'Solo mayores'}
        </button>
      </div>

      {deleteError && <p className="error delete-error">{deleteError}</p>}

      {loading ? (
        <p>Cargando usuarios...</p>
      ) : (
        <>
          <ul className="user-list">
            {users.map((user) => (
              <li key={user.id} onClick={() => setSelectId(user.id)}>
                <span>{user.name}</span>
                <button
                  className="delete-button"
                  onClick={(e) => {
                    e.stopPropagation()
                    eliminarUsuario(user.id)
                  }}
                >
                  Borrar
                </button>
              </li>
            ))}
          </ul>

          {selectUser && (
            <div className="user-detail">
              <h3>Detalle del usuario</h3>
              <p>ID: {selectUser.id}</p>
              <p>Nombre: {selectUser.name}</p>
              <p>Edad: {selectUser.age}</p>
              <p>Email: {selectUser.email}</p>
              <p>País: {selectUser.country.name}</p>
              <p>Roles: {selectUser.roles.map((role) => role.name).join(', ')}</p>
            </div>
          )}
        </>
      )}
    </section>
  )
}
