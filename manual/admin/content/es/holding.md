# Grupo Empresarial

El Grupo Empresarial es la **caja más grande**. Dentro de él están las marcas, las compañías y los colaboradores. Vea en [Marca](#brand), [Compañía](#company) y [Colaborador](#employee). En esta pantalla usted ve sus datos y elige **las reglas de marcaje más fuertes del sistema**.

> Solo quien es **Admin. RR. HH.** usa esta pantalla. ¿Usted lo es y no encontró el botón? Cambie el Perfil a **Completo** en el [Menú del usuario](#user-menu).

## Cómo abrirla

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Grupo Empresarial**.
3. ¡Listo! La pantalla se abrió.

![El botón Grupo Empresarial, en el menú de la izquierda](holding-open.png)

## Qué hay en la pantalla

1. **Datos:** el nombre, el contacto y la zona horaria.
2. **Marcaje:** las reglas de cómo marcan las personas.
3. **Editar:** el botón para cambiar algo.

![La pantalla del Grupo Empresarial, con los números 1, 2 y 3](holding-view-wide.png)

## Cómo cambiar los datos

1. Haga clic en **Editar**.
2. Haga clic en el campo que quiere cambiar y escriba.
3. Haga clic en **Guardar**. Si no guarda, nada cambia.

Qué es cada campo:

- **Nombre:** el nombre del grupo.
- **Nombre, Correo Electrónico y Teléfono del Contacto:** la persona con quien hablar.
- **Idioma predeterminado:** la lengua de los correos que envía el sistema. Vale cuando la empresa y la marca no eligieron otra.
- **Zona Horaria:** la hora del lugar donde está el grupo.
- **CPF del responsable predeterminado:** el CPF de quien responde por lo que el sistema registra solo. Solo vale para Brasil.

> Un campo **gris** no se puede cambiar.

![La pantalla para cambiar los datos, con el botón Guardar](holding-data-wide.png)

## Configuración de Marcaje: ¿quién manda?

La Configuración de Marcaje aparece en **tres lugares**. Si cada uno está de una manera, vale la configuración que está **más arriba** en esta lista:

<ol class="ladder">
<li><span><strong>Grupo Empresarial</strong> (esta pantalla). <strong>Manda en todo.</strong> Lo que está configurado aquí vale para todos los colaboradores.</span></li>
<li><span><strong><a href="#employee">Colaborador.</a></strong> Vale solo para esa persona, y <strong>le gana al grupo</strong>. Se usa en lo que no está configurado en el Grupo Empresarial.</span></li>
<li><span><strong><a href="#employees-group">Grupo de Colaboradores.</a></strong> Vale para las personas de ese grupo. Se usa en lo que no está configurado en los dos de arriba.</span></li>
</ol>

> Esto vale para **cada opción, una por una**. Usted puede configurar una opción aquí y dejar las otras para el Colaborador o para el grupo.

## Cómo configurar: flecha, marca o X

- **Flecha azul (Heredar):** **no está configurado aquí**. Vale lo que está configurado en el Colaborador o en el grupo.
- **Marca verde (Activo):** esta configuración está **activa**.
- **X roja (Inactivo):** esta configuración está **desactivada**.

Algunas opciones tienen un **lápiz** en lugar de la marca y la X. El lápiz (Sobrescribir) quiere decir: configurar aquí. Haga clic en él y elija la opción justo debajo.

![La flecha azul elegida](holding-inherit.png "Flecha azul: no configurado aquí")

![La marca verde elegida](holding-on.png "Marca verde: configuración activa")

![La X roja elegida](holding-off.png "X roja: configuración desactivada")

## Ejemplo: ¿Juan puede marcar por la web?

| Grupo Empresarial | Colaborador (Juan) | Grupo de Colaboradores | ¿Juan puede? |
| --- | --- | --- | --- |
| **✕ Inactivo** | ✓ Activo | ✓ Activo | **No.** El Grupo Empresarial manda en todo. |
| ↓ Heredar | **✓ Activo** | ✕ Inactivo | **Sí.** Juan le gana al grupo. |
| ↓ Heredar | ↓ Heredar | **✓ Activo** | **Sí.** Valió el grupo de Juan. |
| ↓ Heredar | ↓ Heredar | ↓ Heredar | **No.** No está configurado en ningún lugar. |

> **¡Cuidado!** Una marca o una X aquí pasa por encima de lo que está en el registro de cada persona. Úsela solo cuando la regla sea **igual para todos**. ¿Tiene dudas? **No cambie nada.** Cambiar una marca verde por la flecha azul puede desactivar el marcaje de **todos**, si no está configurado en el Colaborador ni en el grupo.

## Las partes de la Configuración de Marcaje

1. **Cercas Virtuales:** los lugares donde se puede marcar.
2. **Marcaje Web:** marcar por el navegador de internet.
3. **Marcaje en Dispositivo Individual:** marcar con la aplicación, en el celular de la propia persona.
4. **Marcaje en Kiosk:** marcar en un dispositivo que todos usan.
5. **Guardar:** guarda todo lo que usted cambió.

![La Configuración de Marcaje, con los números del 1 al 5](holding-punch-wide.png)

## Cómo cambiar una regla

1. Haga clic en **Marcaje** y después en **Editar**.
2. Busque la opción y haga clic en la **flecha**, en la **marca**, en la **X** o en el **lápiz**.
3. ¿Hizo clic en el lápiz? Elija la opción debajo de él.
4. Haga clic en **Guardar**.

> ¿No entendió una opción? Pase el mouse por el **?** al lado de su nombre: aparece una explicación.

## Modo de ubicación

Dice si la aplicación mira **dónde está la persona** a la hora de marcar. La cerca es el círculo en el mapa que muestra el lugar de trabajo. Usted la dibuja en [Valla Virtual](#geofence).

- **Desactivada:** la persona marca en cualquier lugar. El sistema **no sabe** dónde estaba.
- **Registrar la ubicación:** la persona marca en cualquier lugar. El sistema **guarda** dónde estaba, y no revisa la cerca.
- **Avisar fuera de la cerca:** dentro de la cerca, marca normal. Fuera de ella, aparece el aviso **Fuera del área permitida**, y la persona **elige**: **Registrar de todos modos** o **Cancelar**.
- **Bloquear fuera de la cerca:** dentro de la cerca, marca normal. Fuera de ella, el marcaje **no se hace**. La persona tiene que ir al lugar de trabajo.

En **Avisar** y **Bloquear**, el sistema también guarda dónde estaba la persona cuando se hizo el marcaje.

> **Avisar** y **Bloquear** necesitan una cerca configurada, en **Cercas Virtuales**. Si allí todo está en **Heredar**, no hay cerca para revisar, y la persona marca en cualquier lugar.

> En el Kiosk la opción se llama **Geolocalización** y solo tiene sí o no: guardar el lugar o no guardarlo.

![Las opciones del Modo de ubicación](holding-location.png)

## Cercas Virtuales

La cerca es un **círculo en el mapa**: dentro de él, se puede marcar. Usted la dibuja en [Valla Virtual](#geofence). Solo funciona con el Modo de ubicación en **Avisar** o **Bloquear fuera de la cerca**.

- **Heredar:** no está configurado aquí. Valen las cercas del Colaborador o del grupo.
- **Ninguna cerca:** ningún lugar está permitido.
- **Cercas seleccionadas:** solo valen los lugares que usted elija.

> **¡Cuidado!** "Ninguna cerca" **no** quiere decir "se puede en cualquier lugar". Con **Bloquear fuera de la cerca**, ¡nadie puede marcar! Para dejar marcar en cualquier lugar, cambie el Modo de ubicación a **Registrar la ubicación** o **Desactivada**.

![Las opciones de las Cercas Virtuales](holding-fences-wide.png)

## FaceAId: reconocer el rostro

- **Sin reconocimiento:** no revisa el rostro.
- **Puntuación:** revisa el rostro y guarda solo una nota, que dice cuánto se parece a la persona.
- **Puntuación + biometría:** revisa el rostro y guarda la nota y los datos del rostro.

![Las opciones del FaceAId](holding-face.png)

## Tipos de Evento

- **Automático:** aparece **un solo botón** para marcar.
- **Entrada/Salida:** aparecen **dos botones**, uno para entrar y otro para salir.

> Si elige los dos tipos, aparecen los **dos botones**.

![La opción Tipos de Evento](holding-events.png)

## Almacenamiento de Fotos

Dice por **cuántos días** se guarda la foto de la persona. Use el **+** y el **-** para elegir.

> Con **0**, la foto no se guarda.

![La opción Almacenamiento de Fotos, con 30 días](holding-photos.png)

## Informe de fraude

Fraude es intentar engañar al sistema, como usar la foto de otra persona. La aplicación **siempre impide** el fraude. Esta opción solo dice si **avisa** al sistema.

- **Desactivado:** lo impide y no avisa.
- **Activado:** lo impide y avisa.
- **Activado, con la posición:** lo impide, avisa y dice también el lugar.

En el Kiosk, después del Grupo Empresarial vale la configuración del **propio dispositivo** (en la pantalla [Kiosk](#kiosk)), y no la del Colaborador.

> Para ver los avisos, abra [Fraude de Marcación](#punching-fraud) en el menú de la izquierda.

![Las opciones del Informe de fraude](holding-fraud.png)
