# Valla Virtual

La valla es un **círculo en el mapa**. Dentro de él, la persona puede marcar. En esta pantalla usted dibuja los círculos, uno para cada lugar de trabajo.

> Quien es **Admin. RR. HH.** o **RR. HH.** puede crear, cambiar y borrar.

## Cómo abrirla

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Valla Virtual**.
3. ¡Listo! El mapa y la lista de vallas se abrieron.

![El botón Valla Virtual, en el menú de la izquierda](geofence-open.png)

## El mapa y la lista

1. **Nombre:** escriba aquí para buscar una valla.
2. **Crear:** hace una valla nueva.
3. **Lápiz:** cambia la valla.
4. **Ojo:** muestra la valla, sin cambiar nada.
5. **Basurero:** borra la valla.

En el mapa, el círculo **verde** está activo y el **rojo** está inactivo. El número en el mapa es el mismo de la lista.

![El mapa con cuatro vallas y la lista, con los números del 1 al 5](geofence-list-wide.png)

## Cómo crear una valla

Haga clic en **Crear** y siga los números de la figura:

1. **Nombre:** póngale el nombre del lugar, como "Tienda Centro".
2. **Descripción:** escriba algo que ayude a recordar. No es obligatoria.
3. **Dibujar Área:** hace el círculo en el mapa. Vea cómo justo debajo.
4. **Guardar:** haga clic aquí al final. Si no guarda, la valla no existe.

> Antes de dibujar, encuentre el lugar en el mapa: arrastre el mapa con el mouse y use el **+** para acercarse.

![La pantalla para crear una valla, con los números del 1 al 4](geofence-create-wide.png)

## Cómo dibujar el círculo

1. Haga clic en **Dibujar Área**.
2. Presione el botón del mouse **en el centro del lugar** y no lo suelte.
3. Arrastre hacia un lado. El círculo crece.
4. Suelte el botón. ¡Listo, el círculo está hecho!

Después de dibujar, usted puede ajustar:

1. **Radio:** el tamaño del círculo, en **metros**, del centro hasta el borde.
2. **Insertar Coordenadas desde un Enlace:** abra el lugar en Google Maps, copie el enlace **de la barra de arriba del navegador** y péguelo aquí. El círculo aparece en el centro de ese mapa, con 100 metros. El enlace corto, del botón Compartir, no funciona.
3. **Rediseñar:** cambia el círculo por otro, que usted dibuja de nuevo.

![La valla dibujada en el mapa, con los números del 1 al 3](geofence-circle-wide.png)

## Creé la valla. ¿Ya funciona?

**¡Todavía no!** La valla sola no hace nada. Alguien tiene que usarla:

1. Abra la **Configuración de Marcaje** del [Grupo Empresarial](#holding), del [Colaborador](#employee) o del [Grupo de Colaboradores](#employees-group).
2. En **Cercas Virtuales**, elija **Cercas seleccionadas** y marque su valla.
3. En **Modo de ubicación**, elija **Avisar fuera de la cerca** o **Bloquear fuera de la cerca**. Aparece dos veces: en **Marcaje Web** y en **Marcaje en Dispositivo Individual**. Configure los dos.
4. Haga clic en **Guardar**.

> Allí la valla se llama **cerca**. Es **lo mismo**. Y son **dos** configuraciones: **cuál** es el lugar y **qué hacer** fuera de él. Si falta una, la valla no funciona.

![Las opciones de las Cercas Virtuales, en la Configuración de Marcaje](holding-fences-wide.png)

## ¿Qué pasa fuera de la valla?

| Modo de ubicación | Dentro de la valla | Fuera de la valla |
| --- | --- | --- |
| **Desactivada** | Marca. | Marca. Nadie mira el lugar. |
| **Registrar la ubicación** | Marca. | Marca. El lugar queda guardado. |
| **Avisar fuera de la cerca** | Marca. | Avisa. La persona elige si marca de todos modos. |
| **Bloquear fuera de la cerca** | Marca. | **No marca.** |

> ¿Eligió varias vallas? Basta con que la persona esté **dentro de una** de ellas.

![Las opciones del Modo de ubicación](holding-location.png)

## ¿Quién manda?

Vale la configuración que está **más arriba** en esta lista:

<ol class="ladder">
<li><span><strong><a href="#holding">Grupo Empresarial.</a></strong> <strong>Manda en todo.</strong> Lo que está configurado allí vale para todos.</span></li>
<li><span><strong><a href="#employee">Colaborador.</a></strong> Vale solo para esa persona, y <strong>le gana al grupo</strong>.</span></li>
<li><span><strong><a href="#employees-group">Grupo de Colaboradores.</a></strong> Se usa en lo que no está configurado en los dos de arriba.</span></li>
</ol>

Las vallas **no se suman**. Si el Colaborador tiene la valla "Tienda Centro" y el grupo tiene la valla "Depósito", solo vale la **Tienda Centro**.

> **¡Cuidado!** "Ninguna cerca" **no** quiere decir "se puede en cualquier lugar". Con **Bloquear fuera de la cerca**, ¡nadie puede marcar!

## Cómo apagar una valla

Úselo cuando el lugar cerró, pero usted quiere conservar la valla.

1. En la lista, haga clic en el **lápiz** de la valla.
2. En **Status**, elija **Inactivo**.
3. Haga clic en **Guardar**.

> **¡Cuidado!** Una valla inactiva **no cuenta**. Si todas las vallas elegidas para la persona están inactivas, es igual a "Ninguna cerca". Con **Bloquear fuera de la cerca**, ella **no puede marcar en ningún lugar**.

![El campo Status, en la pantalla para cambiar la valla](geofence-status.png)

## Cómo borrar una valla

1. En la lista, haga clic en el **basurero** de la valla.
2. El sistema pregunta si está seguro. Haga clic en **Confirmar**.

> El sistema **no deja** borrar una valla que está **en uso** en una Configuración de Marcaje. Primero quítela de allí. Después vuelva y bórrela.

![La ventana que pregunta si quiere borrar la valla](geofence-delete.png)

## ¿Y en el Kiosk?

El [Kiosk](#kiosk) **no bloquea** por la valla: se queda quieto en su lugar. El **Modo de ubicación** vale solo para el marcaje en el **celular de la persona** y en la **web**.

Pero la valla todavía ayuda a revisar. Con la **Geolocalización** del Marcaje en Kiosk activa, el marcaje en el Kiosk aparece como **Dentro** o **Fuera**. Vea cómo en [Kiosk](#kiosk).

## ¿Quién marcó fuera de la valla?

Vea [Marcajes](#punching): la columna **Geocerca** dice si cada persona marcó dentro o fuera.
