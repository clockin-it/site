# Marcajes

Cada vez que la persona entra o sale, marca. Eso se llama **marcaje**. Esta pantalla muestra **todos los marcajes**: quién marcó, a qué hora y dónde.

> Aquí solo se mira: **nadie cambia ni borra** un marcaje. Quien es **Admin. RR. HH.** o **RR. HH.** ve los marcajes de todos. Quien es **Gerente** ve los de su equipo y los suyos. Vea en [Entrar al sistema](#sign-in).

## Cómo abrirla

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Marcajes**.
3. ¡Listo! La lista de marcajes se abrió.

![El botón Marcajes, en el menú de la izquierda](punching-open.png)

## La lista de marcajes

Cada fila es un marcaje. El más nuevo está arriba.

1. **Mostrar Mapa:** muestra en el mapa dónde marcó cada persona.
2. **Filtros:** muestra solo lo que usted quiere ver.
3. **Exportar:** descarga los marcajes, para abrirlos en una hoja de cálculo.
4. **Título de la columna:** haga clic en él para cambiar el orden de la lista.
5. **Fila:** haga clic en ella para ver todo sobre el marcaje.

![La lista de marcajes, con los números del 1 al 5](punching-list-wide.png)

## ¿Qué quiere decir cada columna?

¿No entendió un dibujo? Pase el mouse por encima y lea el nombre.

- **Foto** y **Face AId:** la **marca verde** dice que la foto o el rostro se registró. La **X roja** dice que no.
- **Evento:** **Entrada** (flecha verde), **Salida** (flecha roja) o **Automático** (robot azul). Automático es cuando hay un solo botón para marcar.
- **Estado:** hoy siempre es **Marcado**.
- **Sincronización:** **En línea** quiere decir que había internet. **Sin conexión** quiere decir que no había: el marcaje quedó en el dispositivo y se envió después.
- **Colector:** con qué marcó la persona. **App** es su celular. [Kiosk](#kiosk) es el dispositivo que todos usan. **WEB** es el navegador de internet.
- **Geocerca:** si la persona estaba en el lugar correcto. Vea los colores aquí abajo.
- **Registrado en:** la hora en que la persona marcó.
- **Sincronizado en:** la hora en que el marcaje llegó al sistema.

## Los colores de la valla

La valla es un círculo en el mapa que muestra el área para marcar. Vea más en [Valla Virtual](#geofence).

- **Verde (Dentro):** marcó dentro de la valla.
- **Roja (Fuera):** marcó fuera de la valla. El marcaje **vale**, pero revise el lugar.
- **Azul (No requerida):** el sistema no pidió el lugar. Es lo normal en el Kiosk.
- **Amarilla (Sin ubicación):** el dispositivo no dijo dónde estaba.
- **Naranja (Sin geocercas):** la persona no tiene ninguna valla elegida.

## Cómo ver en el mapa

1. **Mostrar Mapa:** abre el mapa. **Ocultar Mapa** lo cierra.
2. **El mapa:** cada pin es un marcaje, con el color de la valla. El círculo verde con un número junta marcajes que están cerca: haga clic en él para separarlos.
3. **Idx:** el número del pin en el mapa.

> Un marcaje **sin lugar** no aparece en el mapa. Sigue en la lista.

![El mapa al lado de la lista, con los números del 1 al 3](punching-map-wide.png)

## Las palabras cortas

Con el mapa abierto, la lista tiene menos espacio. Algunos títulos se acortan:

| Aparece | Quiere decir |
| --- | --- |
| **Idx** | El número del marcaje, en la lista y en el mapa |
| **Evt.** | Evento: entrada, salida o automático |
| **Est.** | Estado |
| **Col.** | Colector: con qué marcó la persona |
| **Geoc.** | Geocerca: dentro o fuera del lugar |

Algunas columnas desaparecen, como la Foto. Cierre el mapa y vuelven.

## Cómo filtrar

Haga clic en **Filtros** y elija. La lista cambia **en el momento**.

1. **Dónde trabaja la persona:** la marca, la compañía, la unidad o el departamento.
2. **Gerente** y **Colaborador:** escriba el nombre o la matrícula. El gerente muestra a su equipo.
3. **Cómo fue el marcaje:** el evento, la valla, el colector y otros. Puede elegir más de uno.
4. **Fecha de Inicio** y **Fecha Final:** el primer y el último día.
5. **Hora de Inicio** y **Hora de Fin:** solo funcionan después de elegir la fecha.
6. **Eliminar todos los filtros:** vuelve a mostrar todo.
7. **Cerrar:** cierra los filtros. Su elección sigue valiendo.

Cada filtro elegido aparece encima de la lista. Para quitar uno, haga clic en su **X**.

![Los filtros, con los números del 1 al 7](punching-filters-wide.png)

## La pantalla del marcaje

Haga clic en una fila de la lista, o en un pin del mapa, para ver:

1. **X:** cierra y vuelve a la lista.
2. **Flechas:** muestran el marcaje anterior y el siguiente.
3. **Generación de Justificante:** descarga el comprobante de este marcaje.
4. **Registro:** cómo fue el marcaje.
5. **Verificación:** la valla, la foto y el rostro. La nota del **Face AId** dice cuánto se parece el rostro al de la persona.
6. **Foto:** haga clic en ella para verla más grande.
7. **Horarios:** la hora del marcaje y la hora en que llegó al sistema.
8. **Mapa:** el pin es la persona. El círculo grande es la valla.

![La pantalla del marcaje, con los números del 1 al 8](punching-view-wide.png)

## ¿La foto no aparece?

Lea lo que está escrito en su lugar:

- **No registrado:** el marcaje vino sin foto.
- **Esperando:** la foto todavía no llegó al sistema.
- **No pedida por la config:** la regla de marcaje dice que no se guardan fotos.
- **Eliminada:** el tiempo de guardar la foto terminó.

> La opción **Almacenamiento de Fotos** dice por cuántos días se guarda la foto. Vea [Grupo Empresarial](#holding).

## Cómo descargar el comprobante

El comprobante es un **papel en PDF** que prueba que la persona marcó.

1. Abra el marcaje.
2. Haga clic en **Generación de Justificante**.
3. Espere. El archivo aparece en las descargas del navegador.

> ¿El botón está **apagado**? Pase el mouse por encima para leer el motivo. El comprobante solo existe para quien trabaja en **Brasil**.

## Cómo exportar

Antes, filtre la lista: el archivo lleva **solo lo que está en el filtro**. Después haga clic en **Exportar**.

1. **Todos** o **Elegir:** lleva todos los campos, o solo los que usted marque.
2. **Campos:** haga clic en cada uno que quiera. Los verdes van al archivo.
3. **Exportar CSV:** descarga el archivo.

¿Son más de 1.000 marcajes? El sistema pregunta antes si usted quiere filtrar o exportar de todos modos.

![La ventana de exportar, con los números del 1 al 3](punching-export-wide.png)

## ¿Qué ve el Gerente?

- Los marcajes **de su equipo** y **los suyos**. Los otros no aparecen.
- Si la persona cambió de gerente, los marcajes antiguos quedan con el **gerente antiguo**.
- El comprobante, solo de **sus propios** marcajes, y por **3 días**. Después de eso, o para el equipo, pídalo a **RR. HH.**

## ¿No encontró un marcaje? Revise

1. ¿Quedó algún **filtro** activo? La pantalla recuerda el último que usted usó.
2. ¿El dispositivo estaba **sin internet**? El marcaje solo aparece cuando se conecta.
3. ¿La persona **puede** marcar? Vea el **Registro de marcaje** en [Colaborador](#employee).

> ¿Quiere saber la hora en que la persona **debería** entrar? Eso está en la [Escala](#schedule). ¿Quiere **contar** los marcajes de cada persona? Vea el [Informe de Marcación](#punching-report).
