# Departamento

El Departamento es una **parte de la unidad**, como el "Mostrador" dentro de "Ventas". Es donde trabajan las personas. Está dentro de una [Unidad Organizacional](#organizational-unit).

<!-- only: system -->

> Quien es **Admin. RR. HH.** puede cambiarlo. Quien es **RR. HH.** solo puede mirar. ¿No encontró el botón? Cambie el Perfil a **Completo** en el [Menú del usuario](#user-menu).

<!-- only: wfs successfactors -->

> Los departamentos vienen de **{provider}**, otro sistema de su empresa. Aquí usted **solo mira**. ¿No encontró el botón? Cambie el Perfil a **Completo** en el [Menú del usuario](#user-menu).

<!-- end -->

## Cómo abrirlo

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Departamento**.
3. ¡Listo! La lista de departamentos se abrió.

![El botón Departamento, en el menú de la izquierda](department-open.png)

## La lista de departamentos

1. **Nombre:** escriba aquí para buscar un departamento.
<!-- only: system -->
2. **Lápiz:** cambia el departamento. Solo aparece para quien es **Admin. RR. HH.**
<!-- only: wfs successfactors -->
2. **Lápiz:** abre el departamento. Solo aparece para quien es **Admin. RR. HH.**
<!-- end -->
3. **Ojo:** muestra el departamento.

![La lista de departamentos, con los números del 1 al 3](department-list-wide.png)

<!-- only: system -->

## Cómo pedir un departamento nuevo

Solo el **soporte de clockin.it** crea un departamento. Por eso, usted no ve el botón Crear.

1. Anote la [Compañía](#company) y la [Unidad Organizacional](#organizational-unit) donde va a estar.
2. Elija un **código** corto, como "mostrador". No se puede repetir en la misma unidad.
3. Elija el **nombre** que todos conocen, como "Mostrador".
4. Hable con el soporte de clockin.it.

> **¡Revise bien la compañía y la unidad!** Después de creado, el departamento ya no puede cambiar esta información.

<!-- only: wfs successfactors -->

## ¿De dónde viene un departamento nuevo?

Se crea en **{provider}**, y clockin.it lo copia de allá solo.

1. Pida el departamento nuevo a quien cuida de **{provider}**.
2. Espere la próxima copia. No es en el mismo momento.
3. Busque el departamento en la lista.

<!-- end -->

## La pantalla del departamento

Haga clic en el **ojo**, en la lista, para ver:

<!-- only: system -->
1. **Editar:** cambia los datos.
<!-- only: wfs successfactors -->
1. **Editar:** abre los datos. Están en **gris**, porque vienen de **{provider}**.
<!-- end -->
2. **Información Básica:** el nombre y el código.
3. **Marca:** la marca de la compañía.
4. **Compañía:** la compañía donde está.
5. **Unidad Organizacional:** la unidad donde está.

![La pantalla del departamento, con los números del 1 al 5](department-view-wide.png)

## Cómo cambiar un departamento

<!-- only: system -->

En la lista, haga clic en el **lápiz** del departamento y siga los números de la figura:

1. **Código de Compañía:** su compañía. Está en **gris**, porque no cambia.
2. **Código Unidad Organizacional:** su unidad. También está en **gris**.
3. **Código del Departamento:** el nombre corto para el sistema.
4. **Nombre:** el nombre que todos conocen.
5. **Status:** dice si el departamento funciona. Está explicado más abajo.
6. **Guardar:** haga clic aquí al final. Si no guarda, nada cambia.

¿Los otros campos también están en gris? Vienen de **otro sistema** de su empresa. Cámbielos allá.

![La pantalla para cambiar el departamento, con los números del 1 al 6](department-edit-wide.png)

<!-- only: wfs -->

Cámbielo en **{provider}**, y no aquí. ¿Hizo clic en el **lápiz**? Todos los campos están en **gris**:

1. **Aviso azul:** dice qué campos vienen de **{provider}**: la compañía, la unidad, el código, el nombre y el status.

Pida el cambio a quien cuida de **{provider}**. Después, aparece aquí solo.

![La pantalla del departamento con los campos en gris y el aviso azul, en el número 1](department-wfs-edit-wide.png)

<!-- only: successfactors -->

Cámbielo en **{provider}**, y no aquí. ¿Hizo clic en el **lápiz**? Todos los campos están en **gris**:

1. **Aviso azul:** dice qué campos vienen de **{provider}**: la compañía, la unidad, el código, el nombre y el status.

Pida el cambio a quien cuida de **{provider}**. Después, aparece aquí solo.

![La pantalla del departamento con los campos en gris y el aviso azul, en el número 1](department-successfactors-edit-wide.png)

<!-- end -->

## ¿Activo o inactivo?

<!-- only: system -->

- **Activo:** el departamento funciona normalmente.
- **Inactivo:** nadie de ese departamento puede **marcar**. Las personas siguen registradas.

¿Volvió a **Activo**? Las personas pueden marcar otra vez.

> **¡Cuidado!** ¿Usted trabaja en ese departamento? Si está inactivo, **usted tampoco entra** en el sistema.

<!-- only: wfs successfactors -->

El **Status** viene de **{provider}**.

- **Activo:** el departamento funciona normalmente.
- **Inactivo:** nadie de ese departamento puede **marcar**. Las personas siguen registradas.

<!-- end -->

## Cómo cambiar a una persona de departamento

<!-- only: system -->

1. Abra a la persona en [Colaborador](#employee) y haga clic en **Editar**.
2. Elija el **Departamento** nuevo. ¿Es de otra unidad? Cambie antes la **Unidad Organizacional**.
3. Elija otra vez el **Gerente**: el sistema borra ese campo.
4. Haga clic en **Guardar**.

<!-- only: wfs successfactors -->

El departamento de cada persona también viene de **{provider}**. Pida el cambio a quien cuida de él. Después, el departamento nuevo aparece en [Colaborador](#employee).

<!-- end -->

## Cómo borrar un departamento

<!-- only: system -->

Solo el **soporte de clockin.it** borra un departamento. Por eso, usted no ve el basurero.

1. Anote el **nombre** y el **código** del departamento.
2. Anote su **compañía** y su **unidad**.
3. Hable con el soporte de clockin.it.

> El sistema **no deja** borrar un departamento que tiene **personas** o **marcajes**. En ese caso, cambie el Status a **Inactivo**.

<!-- only: wfs successfactors -->

No se puede borrar un departamento aquí. Por eso, usted no ve el basurero. Viene de **{provider}**: hable con quien cuida de él.

<!-- end -->

## Regla de marcaje para todo el departamento

¿Quiere dar la misma regla a todos en el departamento? Haga un [Grupo de Colaboradores](#employees-group) del tipo **Departamentos** y elija el departamento en él.
