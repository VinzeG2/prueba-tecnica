
# Live Coding Challenge - React (Mid-Level)

## Objetivo
Construir una pequeña aplicación en **React** que consuma la **API pública GoREST** para buscar y mostrar información de usuarios, aplicando buenas prácticas y algún patrón de diseño para mantener el código escalable.

---

## API a utilizar

- **Base URL:**  
  ```
  https://gorest.co.in/public/v2/users
  ```
- **Ejemplo de búsqueda por nombre:**  
  ```
  GET https://gorest.co.in/public/v2/users?name=Alex
  ```
- **Parámetros útiles:**  
  - `name` -> Filtro por nombre parcial o completo.  
  - `page` -> Paginación de resultados.  

---

## Requerimientos

1. **Listado inicial:** Mostrar los primeros 10 usuarios obtenidos desde la API (nombre, email, estado).  
2. **Búsqueda por nombre:** Input de texto que filtre usuarios llamando `?name=<texto>`. Mostrar mensaje si no se encuentran resultados.  
3. **Detalles del usuario:** Al hacer clic en un usuario, mostrar sus datos completos (nombre, email, género, estado).  
4. **Manejo de estados:** Mostrar indicador `loading` mientras carga y mensajes claros en caso de error.  
5. **Paginación:** Permitir navegar entre páginas de resultados usando `?page=`.  
6. **Aplicar un patrón de diseño:** Organiza tu código aplicando algún patrón o enfoque de arquitectura que consideres adecuado para hacer la solución escalable. Explica brevemente tu decisión durante la sesión.  

---

## Bonus

- Guardar el último término de búsqueda en `localStorage` y precargarlo al abrir la app.  
- Evitar llamadas innecesarias a la API (optimización con debounce o memoización).  
- Uso de `useMemo` o `useCallback` para mejorar rendimiento en la lista.

 