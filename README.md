# Programación IV - Ejercicios de React

Repositorio de entrega de los ejercicios de React de la cátedra **Programación IV**
(Tecnicatura Universitaria en Programación - UTN Paraná).

## Estructura

```text
programacion4-react/
   ejercicios-basicos/        (un proyecto Vite con los 7 ejercicios de "React desde cero")
   frontend-endpoints/        (las 8 prácticas de endpoints, cada una en su carpeta con el proyecto completo)
      practica1/
      practica2/
      practica3/
      practica4/
      practica5/
      practica6/
      practica7/
      practica8/
```

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Ejercicios básicos

Proyecto Vite + React + TypeScript con los 7 ejercicios de la guía "React desde cero".
Cada ejercicio vive en su propio archivo dentro de `src` (`Ej1.tsx` ... `Ej7.tsx`) y
`App.tsx` los muestra a todos con un título identificatorio.

```bash
cd ejercicios-basicos
npm install
npm run dev
```

## Frontend endpoints

Cada carpeta (`practica1` ... `practica8`) contiene el proyecto completo y funcionando
hasta esa práctica inclusive. Por ejemplo, `practica3` incluye lo resuelto en las
prácticas 1, 2 y 3.

```bash
cd frontend-endpoints/practica1
npm install
npm run dev
```

Las prácticas consumen la API de la cátedra. Antes de ejecutar una práctica:

1. Copiar `.env.example` a `.env` dentro de la carpeta de la práctica.
2. Ajustar `VITE_API_URL` si la API no corre en `http://localhost:8000`.

La API de la cátedra debe estar disponible en esa URL. Trae estos usuarios para probar:

| Email | Contraseña | Rol |
| --- | --- | --- |
| `mgomez@email.com` | `123` | ADMIN |
| `sfer@email.com` | `123` | REGULAR |

`mgomez` puede crear y borrar usuarios; `sfer` recibe `403` en esas operaciones, lo que sirve
para ver los mensajes de permisos. El token de sesión vence a los 30 minutos (la práctica 8
explica cómo probar ese caso sin esperar).

> La práctica 9 no lleva carpeta: sus respuestas se entregan en el cuestionario.

## Scripts disponibles

En cada proyecto:

- `npm run dev`: servidor de desarrollo.
- `npm run build`: compila TypeScript y genera el build de producción.
- `npm run preview`: previsualiza el build.
- `npm run lint`: análisis estático con oxlint.
