import { useEffect, useState } from 'react'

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

export function UserList({ token }: { token: string }) {
  const [users, setUsers] = useState<User[]>([])
  const [error, setError] = useState<string | null>(null)
  const [me, setMe] = useState<UserDetail | null>(null)
  const [selectId, setSelectId] = useState<number | null>(null)
  const [selectUser, setSelectUser] = useState<UserDetail | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [searchTerm, setSearchTerm] = useState<string>('')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/user`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(async (response) => {
      const data = await response.json()
      if (!response.ok) {
        setError(data.detail)
        return
      }
      setUsers(data)
    }).finally(() => setLoading(false))
  }, [token])

  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` }
    const api = import.meta.env.VITE_API_URL

    fetch(`${api}/user/me/id`, { headers })
      .then((response) => response.json())
      .then(({ id }) => fetch(`${api}/user/${id}`, { headers }))
      .then((response) => response.json())
      .then(setMe)
  }, [token])

  useEffect(() => {
    if (selectId === null) return

    const headers = { Authorization: `Bearer ${token}` }
    const api = import.meta.env.VITE_API_URL

    fetch(`${api}/user/${selectId}`, { headers })
      .then((response) => response.json())
      .then(setSelectUser)
  }, [token, selectId])

  function buscar() {
    if (searchTerm.trim() === '') return

    setLoading(true)
    setError(null)
    setSelectId(null)
    setSelectUser(null)

    const url = `${import.meta.env.VITE_API_URL}/user/search/${encodeURIComponent(searchTerm.trim())}`

    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (response) => {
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
    setSearchTerm('')
    setSelectId(null)
    setSelectUser(null)
    setLoading(true)
    setError(null)
    fetch(`${import.meta.env.VITE_API_URL}/user`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then(async (response) => {
      const data = await response.json()
      if (!response.ok) {
        setError(data.detail)
        return
      }
      setUsers(data)
    }).finally(() => setLoading(false))
  }

  if (error) return <p className="error">{error}</p>

  return (
    <section>
      {me && <h2>Hola, {me.name} ({me.roles.map((rol) => rol.name).join(', ')})</h2>}

      <div>
        <input
          type="text"
          placeholder="Buscar usuario por nombre"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={buscar}>Buscar</button>
        <button onClick={limpiar}>Limpiar</button>
      </div>

      {loading ? (
        <p>Cargando usuarios...</p>
      ) : (
        <>
          <ul className="user-list">
            {users.map((user) => (
              <li key={user.id} onClick={() => setSelectId(user.id)}>
                <span>{user.name}</span>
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
