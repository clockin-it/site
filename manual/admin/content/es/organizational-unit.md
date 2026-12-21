# Unidad Organizacional

La Unidad Organizacional es una **parte de la compañía**, como "Ventas" o "Almacén". Está dentro de una [Compañía](#company), y los departamentos están dentro de ella. Vea en [Departamento](#department).

<!-- only: system -->

> Quien es **Admin. RR. HH.** puede cambiarla. Quien es **RR. HH.** solo puede mirar. ¿No encontró el botón? Cambie el Perfil a **Completo** en el [Menú del usuario](#user-menu).

<!-- only: wfs successfactors -->

> Las unidades vienen de **{provider}**, otro sistema de su empresa. Aquí usted **solo mira**. ¿No encontró el botón? Cambie el Perfil a **Completo** en el [Menú del usuario](#user-menu).

<!-- end -->

## Cómo abrirla

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Unidad Organizacional**.
3. ¡Listo! La lista de unidades se abrió.

![El botón Unidad Organizacional, en el menú de la izquierda](unit-open.png)

## La lista de unidades

1. **Nombre:** escriba aquí para buscar una unidad.
<!-- only: system -->
2. **Lápiz:** cambia la unidad. Solo aparece para quien es **Admin. RR. HH.**
<!-- only: wfs successfactors -->
2. **Lápiz:** abre la unidad. Solo aparece para quien es **Admin. RR. HH.**
<!-- end -->
3. **Ojo:** muestra la unidad.

![La lista de unidades, con los números del 1 al 3](unit-list-wide.png)

<!-- only: system -->

## Cómo pedir una unidad nueva

Solo el **soporte de clockin.it** crea una unidad. Por eso, usted no ve el botón Crear.

1. Anote la [Compañía](#company) donde va a estar la unidad.
2. Elija un **código** corto, como "ventas". No se puede repetir en la misma compañía.
3. Elija el **nombre** que todos conocen, como "Ventas".
4. Hable con el soporte de clockin.it.

> **¡Revise bien la compañía!** Después de creada, la unidad no cambia de compañía.

<!-- only: wfs successfactors -->

## ¿De dónde viene una unidad nueva?

Se crea en **{provider}**, y clockin.it la copia de allá solo.

1. Pida la unidad nueva a quien cuida de **{provider}**.
2. Espere la próxima copia. No es en el mismo momento.
3. Busque la unidad en la lista.

<!-- end -->

## La pantalla de la unidad

Haga clic en el **ojo**, en la lista, para ver:

<!-- only: system -->
1. **Editar:** cambia los datos.
<!-- only: wfs successfactors -->
1. **Editar:** abre los datos. Están en **gris**, porque vienen de **{provider}**.
<!-- end -->
2. **Información Básica:** el nombre y el código.
3. **Marca:** la marca de la compañía.
4. **Compañía:** la compañía donde está la unidad.

![La pantalla de la unidad, con los números del 1 al 4](unit-view-wide.png)

## Cómo cambiar una unidad

<!-- only: system -->

En la lista, haga clic en el **lápiz** de la unidad y siga los números de la figura:

1. **Código de Compañía:** la compañía de la unidad. Está en **gris**, porque no cambia.
2. **Código de unidad organizativa:** el nombre corto para el sistema.
3. **Nombre:** el nombre que todos conocen.
4. **Status:** dice si la unidad funciona. Está explicado más abajo.
5. **Guardar:** haga clic aquí al final. Si no guarda, nada cambia.

¿Los otros campos también están en gris? Vienen de **otro sistema** de su empresa. Cámbielos allá.

![La pantalla para cambiar la unidad, con los números del 1 al 5](unit-edit-wide.png)

<!-- only: wfs -->

Cámbiela en **{provider}**, y no aquí. ¿Hizo clic en el **lápiz**? Todos los campos están en **gris**:

1. **Aviso azul:** dice qué campos vienen de **{provider}**: la compañía, el código, el nombre y el status.

Pida el cambio a quien cuida de **{provider}**. Después, aparece aquí solo.

![La pantalla de la unidad con los campos en gris y el aviso azul, en el número 1](unit-wfs-edit-wide.png)

<!-- only: successfactors -->

Cámbiela en **{provider}**, y no aquí. ¿Hizo clic en el **lápiz**? Todos los campos están en **gris**:

1. **Aviso azul:** dice qué campos vienen de **{provider}**: la compañía, el código, el nombre y el status.

Pida el cambio a quien cuida de **{provider}**. Después, aparece aquí solo.

![La pantalla de la unidad con los campos en gris y el aviso azul, en el número 1](unit-successfactors-edit-wide.png)

<!-- end -->

## ¿Activa o inactiva?

<!-- only: system -->

- **Activo:** la unidad funciona normalmente.
- **Inactivo:** nadie de esa unidad puede **marcar**. Las personas siguen registradas.

¿Volvió a **Activo**? Las personas pueden marcar otra vez.

> **¡Cuidado!** ¿Usted trabaja en esa unidad? Si está inactiva, **usted tampoco entra** en el sistema.

<!-- only: wfs successfactors -->

El **Status** viene de **{provider}**.

- **Activo:** la unidad funciona normalmente.
- **Inactivo:** nadie de esa unidad puede **marcar**. Las personas siguen registradas.

<!-- end -->

## Cómo cambiar a una persona de unidad

<!-- only: system -->

1. Abra a la persona en [Colaborador](#employee) y haga clic en **Editar**.
2. Elija la **Unidad Organizacional** nueva.
3. Elija otra vez el **Departamento** y el **Gerente**: el sistema borra los dos.
4. Haga clic en **Guardar**.

<!-- only: wfs successfactors -->

La unidad de cada persona también viene de **{provider}**. Pida el cambio a quien cuida de él. Después, la unidad nueva aparece en [Colaborador](#employee).

<!-- end -->

## Cómo borrar una unidad

<!-- only: system -->

Solo el **soporte de clockin.it** borra una unidad. Por eso, usted no ve el basurero.

1. Anote el **nombre** y el **código** de la unidad.
2. Anote su **compañía**.
3. Hable con el soporte de clockin.it.

> El sistema **no deja** borrar una unidad que tiene departamentos. En ese caso, cambie el Status a **Inactivo**. Vea en [Departamento](#department).

<!-- only: wfs successfactors -->

No se puede borrar una unidad aquí. Por eso, usted no ve el basurero. Viene de **{provider}**: hable con quien cuida de él.

<!-- end -->

## Regla de marcaje para toda la unidad

¿Quiere dar la misma regla a todos en la unidad? Haga un [Grupo de Colaboradores](#employees-group) del tipo **Unidades Organizacionales** y elija la unidad en él.
