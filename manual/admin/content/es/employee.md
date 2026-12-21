# Colaborador

<!-- only: system -->

Colaborador es **cada persona** que trabaja en la empresa. En esta pantalla usted registra a las personas, cambia sus datos y elige cómo marca cada una.

> Quien es **Admin. RR. HH.** puede registrar, cambiar y borrar. Quien es **RR. HH.** en Brasil solo puede mirar. Fuera de Brasil, también cambia la función de recursos humanos y el Marcaje, con el botón **Editar Configuración** de la lista.

<!-- only: wfs successfactors -->

Colaborador es **cada persona** que trabaja en la empresa. En esta pantalla usted ve a las personas y elige cómo marca cada una.

<!-- only: wfs -->

> Las personas vienen de **{provider}**, otro sistema de su empresa. Aquí usted no las registra ni las borra. Quien es **Admin. RR. HH.** cambia la foto, la función de recursos humanos y el Marcaje. Quien es **RR. HH.** cambia la función de recursos humanos y el Marcaje, con el botón **Editar Configuración** de la lista.

<!-- only: successfactors -->

> Las personas vienen de **{provider}**, otro sistema de su empresa. Aquí usted no las registra ni las borra. Quien es **Admin. RR. HH.** cambia la foto, la función de recursos humanos y el Marcaje. Quien es **RR. HH.** solo puede mirar.

<!-- end -->

## Cómo abrirlo

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Colaborador**.
3. ¡Listo! La lista de personas se abrió.

![El botón Colaborador, en el menú de la izquierda](employee-open.png)

## La lista de personas

<!-- only: system -->

1. **Nombre:** escriba aquí para buscar a alguien.
2. **Crear:** registra a una persona nueva.
3. **Lápiz:** cambia los datos de la persona.
4. **Ojo:** solo muestra los datos, sin cambiar nada.
5. **Basurero:** borra a la persona.

<!-- only: wfs -->

1. **Nombre:** escriba aquí para buscar a alguien.
2. **Lápiz:** cambia lo que se puede cambiar aquí.
3. **Ojo:** solo muestra los datos, sin cambiar nada.
4. **Editar Configuración:** cambia la función de recursos humanos y el Marcaje de la persona.

<!-- only: successfactors -->

1. **Nombre:** escriba aquí para buscar a alguien.
2. **Lápiz:** cambia lo que se puede cambiar aquí.
3. **Ojo:** solo muestra los datos, sin cambiar nada.

<!-- end -->

> Encima de la lista está la pestaña **Face AId**. Muestra los rostros registrados, para quien marca con el rostro.

<!-- only: system -->

![La lista de personas, con los números del 1 al 5](employee-list-wide.png)

<!-- only: wfs -->

![La lista de personas, con los números del 1 al 4](employee-wfs-list-wide.png)

<!-- only: successfactors -->

![La lista de personas, con los números del 1 al 3](employee-successfactors-list-wide.png)

<!-- end -->

<!-- only: system -->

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

<!-- only: wfs successfactors -->

## ¿De dónde viene una persona nueva?

Se registra en **{provider}**, y clockin.it la copia de allá solo.

1. Pida el registro a quien cuida de **{provider}**.
2. Espere la próxima copia. No es en el mismo momento.
3. Busque a la persona en la lista.

## Cómo cambiar los datos de una persona

En la lista, haga clic en el **lápiz** de la persona y siga los números de la figura:

<!-- only: wfs -->

1. **Marcaje:** cómo marca. Está explicado más abajo.
2. **Aviso azul:** dice qué campos vienen de **{provider}**. Están en **gris**.
3. **Foto:** la foto del rostro de la persona.
4. **Función de recursos humanos:** dice si la persona cuida de RR. HH. en el sistema.
5. **Guardar:** haga clic aquí al final. Si no guarda, nada cambia.

> ¿Quiere cambiar un campo **gris**, como el nombre, el correo o el departamento? Pídalo a quien cuida de **{provider}**. Después, el cambio aparece aquí solo.

![La pantalla para cambiar a una persona, con los números del 1 al 5](employee-wfs-edit-wide.png)

<!-- only: successfactors -->

1. **Marcaje:** cómo marca. Está explicado más abajo.
2. **Aviso azul:** dice qué campos vienen de **{provider}**. Están en **gris**.
3. **Foto:** la foto del rostro de la persona.
4. **Otras Identificaciones:** puede quedar vacío.
5. **Función de recursos humanos:** dice si la persona cuida de RR. HH. en el sistema.
6. **Guardar:** haga clic aquí al final. Si no guarda, nada cambia.

> ¿Quiere cambiar un campo **gris**, como el nombre, el correo o el departamento? Pídalo a quien cuida de **{provider}**. Después, el cambio aparece aquí solo.

![La pantalla para cambiar a una persona, con los números del 1 al 6](employee-successfactors-edit-wide.png)

<!-- end -->

## Función de recursos humanos

- **Ninguno:** la persona no cuida de RR. HH. Es lo normal para casi todos.
- **Recursos Humanos:** ve a las personas y cambia algunas cosas.
- **Administrador de Recursos Humanos:** registra, cambia y borra.

> **¡Cuidado!** Elija Administrador solo para quien cuida del sistema.

![Las opciones de la Función de recursos humanos](employee-hr.png)

## Registro de marcaje: ¿la persona marca o no?

No todos necesitan marcar. El campo **Registro de marcaje** dice si **esta persona** marca:

- **Habilitado:** ella marca.
- **Deshabilitado:** ella **no marca** en ningún lugar: ni en la web, ni en el celular, ni en el Kiosk. En la aplicación, solo puede mirar.

<!-- only: wfs successfactors -->

Este campo viene de **{provider}**. ¿Está mal? Hable con quien cuida de **{provider}**.

<!-- end -->

¿Quiere ver quién está habilitado y quién ya marcó? Vea el [Informe de Marcación](#punching-report).

> **No lo confunda** con la **Configuración de Marcaje**, que dice **dónde** marca la persona: **Marcaje Web**, **Marcaje en Dispositivo Individual** o **Marcaje en Kiosk**. Solo funciona para quien está **Habilitado** aquí.

## La pantalla de la persona

<!-- only: system -->

1. **Datos:** quién es y dónde trabaja.
2. **Marcaje:** cómo marca.
3. [Escala](#schedule): los días y los horarios de trabajo.
4. **Editar:** cambia los datos.
5. **Eliminar:** borra a la persona.
6. **Generación de Justificante:** hace el comprobante de sus marcajes. Solo aparece para Brasil.

<!-- only: wfs -->

1. **Datos:** quién es y dónde trabaja.
2. **Marcaje:** cómo marca.
3. [Escala](#schedule): los días y los horarios de trabajo.
4. **Editar:** cambia lo que se puede cambiar aquí.

<!-- only: successfactors -->

1. **Datos:** quién es y dónde trabaja.
2. **Marcaje:** cómo marca.
3. [Escala](#schedule): los días y los horarios de trabajo.
4. **Editar:** cambia lo que se puede cambiar aquí.
5. **Generación de Justificante:** hace el comprobante de sus marcajes.

<!-- end -->

> También puede aparecer el botón **Crear cuenta** o **Restablecer contraseña**. Hace una **contraseña provisional** para que usted se la entregue a la persona. La contraseña aparece **una sola vez**: cópiela antes de cerrar. <!-- Vea cómo la usa la persona en [Entrar al sistema](#sign-in). -->

<!-- only: system -->

![La pantalla de la persona, con los números del 1 al 6](employee-view-wide.png)

<!-- only: wfs -->

![La pantalla de la persona, con los números del 1 al 4](employee-wfs-view-wide.png)

<!-- only: successfactors -->

![La pantalla de la persona, con los números del 1 al 5](employee-successfactors-view-wide.png)

<!-- end -->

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

<!-- only: system -->

1. Haga clic en **Editar**.
2. En **Despedido En**, ponga el último día de trabajo.
3. Haga clic en **Guardar**.

> **No borre** a quien salió: así se guarda el historial. El sistema ni siquiera deja borrar a quien ya tiene registros, como los de la pantalla [Marcajes](#punching).

<!-- only: wfs successfactors -->

El último día de trabajo viene de **{provider}**. Usted no tiene que hacer nada aquí.

1. Quien cuida de **{provider}** pone allá el último día de trabajo.
2. Después de la próxima copia, aparece aquí, en **Despedido En**.

<!-- end -->
