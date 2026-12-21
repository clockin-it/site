# Colaborador

Colaborador es **cada persona** que trabaja en la empresa. En esta pantalla usted registra a las personas, cambia sus datos y elige cómo marca cada una.

> Quien es **Admin. RR. HH.** puede registrar, cambiar y borrar. Quien es **RR. HH.** en Brasil solo puede mirar. Fuera de Brasil, también cambia la función de recursos humanos y el Marcaje, con el botón **Editar Configuración** de la lista.

## Cómo abrirlo

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Colaborador**.
3. ¡Listo! La lista de personas se abrió.

![El botón Colaborador, en el menú de la izquierda](employee-open.png)

## La lista de personas

1. **Nombre:** escriba aquí para buscar a alguien.
2. **Crear:** registra a una persona nueva.
3. **Lápiz:** cambia los datos de la persona.
4. **Ojo:** solo muestra los datos, sin cambiar nada.
5. **Basurero:** borra a la persona.

> Encima de la lista está la pestaña **Face AId**. Muestra los rostros registrados, para quien marca con el rostro.

![La lista de personas, con los números del 1 al 5](employee-list-wide.png)

## Cómo registrar a una persona

Haga clic en **Crear** y llene los campos. Los que tienen **\*** son obligatorios. Siga los números de la figura:

1. **Foto:** la foto del rostro de la persona. No es obligatoria.
2. **Nombre** y **Correo Electrónico** de la persona.
3. **Identificación:** su número en la empresa. Al lado está el **Puesto**, el trabajo que hace.
4. **Identificación Nacional:** es el **CPF**. Solo aparece en Brasil.
5. **Función de recursos humanos:** dice si la persona cuida de RR. HH. en el sistema.
6. **Contratado En:** el día en que empezó. **Despedido En** es el último día de trabajo; déjelo vacío.
7. **Compañía**, [Unidad Organizacional](#organizational-unit) y [Departamento](#department): dónde trabaja. Elija **en este orden**.
8. **Gerente:** quién es su jefe.
9. **Registro de marcaje:** dice si la persona marca.

Al final de la pantalla, haga clic en **Guardar**.

> **Revise bien** la Identificación y la Identificación Nacional: después de guardar, no se pueden cambiar.

![La pantalla para registrar a una persona, con los números del 1 al 9](employee-create-wide.png)

## Función de recursos humanos

- **Ninguno:** la persona no cuida de RR. HH. Es lo normal para casi todos.
- **Recursos Humanos:** ve a las personas y cambia algunas cosas.
- **Administrador de Recursos Humanos:** registra, cambia y borra.

> **¡Cuidado!** Elija Administrador solo para quien cuida del sistema.

![Las opciones de la Función de recursos humanos](employee-hr.png)

## Registro de marcaje: ¿marca o no marca?

- **Habilitado:** la persona marca.
- **Deshabilitado:** la persona **no marca en ningún lugar**.

¿Quiere ver quién marcó en el mes? Vea el [Informe de Marcación](#punching-report).

> **Deshabilitado les gana a todos.** Aunque la Configuración de Marcaje diga "sí", la persona no puede marcar.

## La pantalla de la persona

1. **Datos:** quién es y dónde trabaja.
2. **Marcaje:** cómo marca.
3. [Escala](#schedule): los días y los horarios de trabajo.
4. **Editar:** cambia los datos.
5. **Eliminar:** borra a la persona.
6. **Generación de Justificante:** hace el comprobante de sus marcajes. Solo aparece para Brasil.

> También puede aparecer el botón **Crear cuenta** o **Restablecer contraseña**. Hace una **contraseña provisional** para que usted se la entregue a la persona. La contraseña aparece **una sola vez**: cópiela antes de cerrar. <!-- Vea cómo la usa la persona en [Entrar al sistema](#sign-in). -->

![La pantalla de la persona, con los números del 1 al 6](employee-view-wide.png)

## Configuración de Marcaje solo de esta persona

Úsela cuando **una persona** necesita una regla diferente de las demás.

1. Abra a la persona y haga clic en **Marcaje**.
2. Haga clic en **Editar**.
3. Elija la **flecha**, la **marca**, la **X** o el **lápiz** en cada opción.
4. Haga clic en **Guardar**.

> Las opciones son las mismas del Grupo Empresarial, menos el Informe de fraude del Kiosk. Vea qué hace cada una en [Grupo Empresarial](#holding).

![La Configuración de Marcaje de la persona](employee-punch-wide.png)

## ¿Quién manda?

Vale la configuración que está **más arriba** en esta lista:

<ol class="ladder">
<li><span><strong><a href="#holding">Grupo Empresarial.</a></strong> <strong>Manda en todo.</strong> Lo que está configurado allí vale para todos.</span></li>
<li><span><strong>Colaborador</strong> (esta pantalla). Vale solo para esta persona, y <strong>le gana al grupo</strong>.</span></li>
<li><span><strong><a href="#employees-group">Grupo de Colaboradores.</a></strong> Se usa en lo que no está configurado en los dos de arriba.</span></li>
</ol>

Ejemplo: el grupo de Juan **no** marca por la web, pero Juan lo necesita.

| Grupo Empresarial | Colaborador (Juan) | Grupo de Colaboradores | ¿Juan puede? |
| --- | --- | --- | --- |
| ↓ Heredar | **✓ Activo** | ✕ Inactivo | **Sí.** Juan le gana al grupo. |
| **✕ Inactivo** | ✓ Activo | ✕ Inactivo | **No.** El Grupo Empresarial manda en todo. |

> ¿Cambió algo aquí y no pasó nada? Revise dos cosas: ¿el **Registro de marcaje** de la persona está Habilitado? En el **Grupo Empresarial**, ¿esa opción está en la **flecha azul**?

## Cuando la persona sale de la empresa

1. Haga clic en **Editar**.
2. En **Despedido En**, ponga el último día de trabajo.
3. Haga clic en **Guardar**.

> **No borre** a quien salió: así se guarda el historial. El sistema ni siquiera deja borrar a quien ya tiene registros, como los de la pantalla [Marcajes](#punching).
