## Pruebas realizadas

Servidor corriendo en `http://localhost:3000`.

### Escenario 1 — GET /api/users: listar usuarios

Método: `GET`  
URL: `http://localhost:3000/api/users`  
Resultado esperado: `200 OK`

Explicación:

El servidor responde correctamente mostrando la lista de usuarios registrados en la base de datos.

Link: [Ver captura](docs/screenshots/PE24_prueba1_GET_todos.png)

![GET usuarios](docs/screenshots/PE24_prueba1_GET_todos.png)

---

### Escenario 2 — POST /api/users: crear usuario

Método: `POST`  
URL: `http://localhost:3000/api/users`  
Resultado esperado: `201 Created`

Explicación:

El servidor crea correctamente un nuevo usuario con los datos enviados desde Postman.

Link: [Ver captura](docs/screenshots/PE24_prueba2_POST_crear.png)

![POST crear usuario](docs/screenshots/PE24_prueba2_POST_crear.png)

---

### Escenario 3 — PUT /api/users/:id: actualizar usuario

Método: `PUT`  
URL: `http://localhost:3000/api/users/4`  
Resultado esperado: `200 OK`

Explicación:

El servidor actualiza correctamente el nombre del usuario seleccionado mediante su id.

Link: [Ver captura](docs/screenshots/PE24_prueba3_PUT_actualizar.png)

![PUT actualizar usuario](docs/screenshots/PE24_prueba3_PUT_actualizar.png)

---

### Escenario 4 — DELETE /api/users/:id: eliminar usuario

Método: `DELETE`  
URL: `http://localhost:3000/api/users/4`  
Resultado esperado: `200 OK`

Explicación:

El servidor elimina correctamente el usuario seleccionado mediante su id.

Link: [Ver captura](docs/screenshots/PE24_prueba4_DELETE_eliminar.png)

![DELETE eliminar usuario](docs/screenshots/PE24_prueba4_DELETE_eliminar.png)

---

### Escenario 5 — GET /api/users/999: usuario no encontrado

Método: `GET`  
URL: `http://localhost:3000/api/users/999`  
Resultado esperado: `404 Not Found`

Explicación:

El servidor responde correctamente con error 404 porque el usuario con id 999 no existe.

Link: [Ver captura](docs/screenshots/PE24_prueba5_GET_404.png)

![GET error 404](docs/screenshots/PE24_prueba5_GET_404.png)