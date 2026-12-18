# Grupo Empresarial

El Grupo Empresarial es la **caja más grande**. Dentro de él están las [marcas](#brand), las [empresas](#company) y las personas. En esta pantalla usted ve sus datos y elige **las reglas de marcaje más fuertes del sistema**.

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
- **Zona Horaria:** la hora del lugar donde está el grupo. Cambiarla aquí **no cambia** las empresas que ya existen.
- **CPF del responsable predeterminado:** el CPF de quien responde por lo que el sistema registra solo. Solo vale para Brasil.

> Un campo **gris** no se puede cambiar.

![La pantalla para cambiar los datos, con el botón Guardar](holding-data-wide.png)

## Configuración de Marcaje: ¿quién manda?

La Configuración de Marcaje aparece en **tres lugares**. Si cada uno dice una cosa, ¿quién manda? El sistema pregunta **de arriba hacia abajo** y obedece **al primero que responde**.

<ol class="ladder">
<li><span><strong>Grupo Empresarial</strong> (esta pantalla). Les gana a todos. Lo que usted elige aquí vale para <strong>todas las personas</strong>.</span></li>
<li><span><strong><a href="#employee">Colaborador.</a></strong> Vale solo para esa persona. Se le pregunta si el Grupo Empresarial no respondió.</span></li>
<li><span><strong><a href="#employees-group">Grupo de Colaboradores.</a></strong> Vale para las personas de ese grupo. Se le pregunta si los dos de arriba no respondieron.</span></li>
</ol>

¿Nadie respondió? Entonces queda **desactivado**.

> El sistema hace esa pregunta para **cada opción, una por una**. Usted puede mandar en una opción aquí y dejar las otras para los de abajo.

## Cómo responder: flecha, marca o X

- **Flecha azul (Heredar):** "yo no respondo". El sistema le pregunta al siguiente, abajo.
- **Marca verde (Activo):** "sí, para todos".
- **X roja (Inactivo):** "no, para nadie".

Algunas opciones tienen un **lápiz** en lugar de la marca y la X. El lápiz (Sobrescribir) quiere decir: "yo respondo". Haga clic en él y elija la respuesta justo debajo.

![La flecha azul elegida](holding-inherit.png "Flecha azul: pregunte al siguiente")

![La marca verde elegida](holding-on.png "Marca verde: sí, para todos")

![La X roja elegida](holding-off.png "X roja: no, para nadie")

## Ejemplo: ¿Juan puede marcar por la web?

| Grupo Empresarial | Colaborador (Juan) | Grupo de Colaboradores | ¿Juan puede? |
| --- | --- | --- | --- |
| **✕ Inactivo** | ✓ Activo | ✓ Activo | **No.** El Grupo Empresarial respondió primero. |
| ↓ Heredar | **✓ Activo** | ✕ Inactivo | **Sí.** Valió el registro de Juan. |
| ↓ Heredar | ↓ Heredar | **✓ Activo** | **Sí.** Valió el grupo de Juan. |
| ↓ Heredar | ↓ Heredar | ↓ Heredar | **No.** Nadie respondió: queda desactivado. |

> **¡Cuidado!** Una marca o una X aquí pasa por encima de lo que está en el registro de cada persona. Úsela solo cuando la regla sea **igual para todos**. ¿Tiene dudas? **No cambie nada.** Cambiar una marca verde por la flecha azul puede desactivar el marcaje de **todos**, si nadie de abajo responde.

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
3. ¿Hizo clic en el lápiz? Elija la respuesta debajo de él.
4. Haga clic en **Guardar**.

> ¿No entendió una opción? Pase el mouse por el **?** al lado de su nombre: aparece una explicación.

## Modo de ubicación

Dice qué hace la aplicación con el **lugar** donde está la persona.

- **Desactivada:** no mira el lugar.
- **Registrar la ubicación:** guarda el lugar y deja marcar en cualquier lugar.
- **Avisar fuera de la cerca:** si la persona está lejos, avisa y pregunta si quiere marcar de todos modos.
- **Bloquear fuera de la cerca:** si la persona está lejos, **no la deja** marcar.

> En el Kiosk la opción se llama **Geolocalización** y solo tiene sí o no: guardar el lugar o no guardarlo.

![Las opciones del Modo de ubicación](holding-location.png)

## Cercas Virtuales

La [cerca](#geofence) es un **círculo en el mapa**: dentro de él, se puede marcar. Solo funciona con el Modo de ubicación en **Avisar** o **Bloquear fuera de la cerca**.

- **Heredar:** responde el siguiente.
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

En el Kiosk, después del Grupo Empresarial responde el **propio dispositivo** (en la pantalla [Kiosk](#kiosk)), y no el Colaborador.

> Para ver los avisos, abra [Fraude de Marcación](#punching-fraud) en el menú de la izquierda.

![Las opciones del Informe de fraude](holding-fraud.png)
