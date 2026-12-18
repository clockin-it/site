# Compañía

La Compañía es **quien contrata a las personas**. En Brasil, cada una tiene su **CNPJ**. Está dentro de una [Marca](#brand).

> Quien es **Admin. RR. HH.** puede crear, cambiar y borrar. Quien es **RR. HH.** solo puede mirar. ¿No encontró el botón? Cambie el Perfil a **Completo** en el [Menú del usuario](#user-menu).

## Cómo abrirla

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Compañía**.
3. ¡Listo! La lista de compañías se abrió.

![El botón Compañía, en el menú de la izquierda](company-open.png)

## La lista de compañías

1. **Descripción:** escriba aquí el nombre de la compañía para buscarla.
2. **Crear:** hace una compañía nueva.
3. **Lápiz:** cambia la compañía.
4. **Ojo:** muestra todo sobre la compañía.
5. **Basurero:** borra la compañía.

![La lista de compañías, con los números del 1 al 5](company-list-wide.png)

## Cómo crear una compañía

Haga clic en **Crear** y siga los números de la figura. Los campos con **\*** son obligatorios.

1. **Localización:** **BRA** es Brasil. **GLB** es cualquier otro país. ¿Este campo no apareció? Vaya al siguiente.
2. **Código de Marca:** la marca de la compañía. ¿Todavía no tiene? Créela primero en [Marca](#brand).
3. **Código de Compañía** y **Nombre:** un código corto, como "tienda-centro", y el nombre que todos conocen.
4. **Nombre Legal:** el nombre que está en los papeles de la compañía, la razón social.
5. **CNPJ/CPF** y **Segundo Documento:** el número de la compañía. El segundo solo hace falta para quien tiene **CNO** o **CAEPF**.
6. **CPF del responsable predeterminado:** el CPF de quien responde por lo que el sistema registra solo. Vacío, vale el del Grupo Empresarial.
7. **Estado**, **Ciudad**, **Dirección** y **Código Postal:** dónde está la compañía. Elija primero el Estado.
8. **Zona horaria:** la hora del lugar. Deje **La del grupo empresarial** si es la misma hora.
9. **Idioma predeterminado:** la lengua de los correos. Deje **Heredar de la marca** para usar la misma de la marca.
10. **Guardar:** haga clic aquí al final. Si no guarda, la compañía no existe.

¿Eligió **GLB**? Aparecen menos campos: la marca, el código, el nombre, la zona horaria y el idioma.

> **Revise bien el CNPJ/CPF:** después de guardar, no se puede cambiar.

![La pantalla para crear una compañía, con los números del 1 al 10](company-create-wide.png)

## La pantalla de la compañía

Haga clic en el **ojo**, en la lista, para ver:

1. **Editar:** cambia los datos.
2. **Eliminar:** borra la compañía.
3. **Obligaciones legales:** descarga los archivos que pide la ley. Solo aparece para Brasil.
4. **Información Básica:** los nombres, los documentos, la dirección, la zona horaria y el idioma.
5. **Marca:** la marca de la compañía.

![La pantalla de la compañía, con los números del 1 al 5](company-view-wide.png)

## Cómo cambiar una compañía

1. En la lista, haga clic en el **lápiz** de la compañía.
2. Cambie lo que quiera.
3. Haga clic en **Guardar**.

> Un campo **gris** no se puede cambiar aquí. Es el CNPJ/CPF, o un dato que viene de otro sistema de su empresa.

## ¿Activa o inactiva?

Al final de la pantalla para cambiar está el **Status**:

- **Activo:** la compañía funciona normalmente.
- **Inactivo:** **nadie de esa compañía puede marcar**. Las personas siguen registradas.

> **¡Cuidado!** En Brasil, cambiar el Status también queda grabado en el archivo de marcajes de la ley. Use **Inactivo** solo cuando la compañía dejó de funcionar.

![La pantalla para cambiar la compañía, con el Status marcado](company-status-wide.png)

## Obligaciones legales

Son los archivos que pide la ley de Brasil. El contador o el inspector puede pedirle uno de ellos.

1. **Certificado Técnico:** el papel que dice que el sistema sigue la ley. Haga clic en **Descargar**.
2. **Fecha de inicio** y **Fecha de finalización:** los días que usted quiere en el AFD y en el reporte.
3. **Archivo Fuente de Datos (AFD):** el archivo de marcajes que lee el inspector. Haga clic en **Descargar**.
4. **Reporte de marcajes:** todos los marcajes, para abrir en una hoja de cálculo. Haga clic en **Exportar CSV**.

En el reporte, usted puede elegir **una sola persona**. Y en **Campos**, haga clic en **Elegir** para quitar lo que no necesita.

> ¿Quiere el AFD completo, desde el primer día? Deje las dos fechas **vacías**.

![La ventana de las Obligaciones legales, con los números del 1 al 4](company-legal-wide.png)

## Cómo borrar una compañía

1. En la lista, haga clic en el **basurero** de la compañía.
2. El sistema pregunta si está seguro. Haga clic en **Confirmar**.

> El sistema **no deja** borrar una compañía que tiene [Unidad Organizacional](#organizational-unit) o [Kiosk](#kiosk). En ese caso, cambie el Status a **Inactivo**.

![La ventana que pregunta si quiere borrar la compañía](company-delete.png)

## Regla de marcaje para toda la compañía

¿Quiere dar la misma regla a todos en la compañía? Haga un [Grupo de Colaboradores](#employees-group) del tipo **Empresas** y elija la compañía en él.
