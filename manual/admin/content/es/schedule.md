# Escala

La Escala muestra **los días y las horas en que trabaja cada persona**. La persona ve su escala en la aplicación y puede recibir recordatorios de los horarios.

Cada horario de la escala se llama **agenda**. Ejemplo: de 08:00 a 12:00 es una agenda. De 13:00 a 17:00 es otra.

> Quien es **Admin. RR. HH.** o **RR. HH.** puede hacer todo en esta pantalla. La Escala **no impide** que alguien marque: solo muestra los horarios. La hora en que la persona marcó está en [Marcajes](#punching).

## Cómo abrirla

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Escala**.
3. ¡Listo! La pantalla se abrió.

![El botón Escala, en el menú de la izquierda](schedule-open.png)

<!-- only: wfs -->

## ¿La escala viene de {provider}?

Abra la escala de una persona. ¿Apareció el aviso de la figura? Entonces su escala viene de **{provider}**, otro sistema de su empresa.

1. **Aviso azul:** dice que aquí usted **solo mira**. Para cambiarla, cámbiela en **{provider}**.

Con el aviso, los botones **Nueva agenda**, **Generar escala** y **Limpiar la escala** no aparecen.

¿No apareció el aviso? La escala de esa persona se hace aquí. Siga el resto de esta página.

![La escala de una persona con el aviso azul, en el número 1](schedule-wfs-month-wide.png)

<!-- end -->

## Por dónde empezar

1. **Colaborador:** escriba el nombre o la matrícula para ver la escala de **una persona**.
2. **Generar escala:** hace muchos días a la vez, para una o **varias personas**.
3. **Importar del sistema de origen:** trae la escala de un archivo.

![La pantalla de la Escala, con los números del 1 al 3](schedule-start-wide.png)

## La escala de una persona

Cada cuadro es un día. Cada franja es una agenda.

1. **Colaborador:** de quién es la escala.
2. **Flechas:** cambian el mes. **Hoy** vuelve al mes de ahora.
3. **Seleccionar agendas:** elige varias, para cambiarlas o eliminarlas juntas.
4. **Calendario** o **Lista:** cambia la forma de ver.
5. **Nueva agenda:** hace una agenda.
6. **Generar escala:** hace muchas agendas a la vez.
7. **Exportar CSV:** descarga la escala del mes, para abrir en una hoja de cálculo.
8. **Limpiar la escala:** elimina muchas agendas a la vez.
9. **Filtrar por estado:** muestra solo lo que usted quiere ver.

¿Vio un **+1** en la franja? La persona sale al **día siguiente**.

![La escala de una persona, con los números del 1 al 9](schedule-month-wide.png)

## Cómo hacer una agenda

Haga clic en el **+** del día, o en **Nueva agenda**. Siga los números de la figura:

1. **Día de inicio:** el día en que la persona entra.
2. **Hora de inicio:** la hora en que entra.
3. **Día de fin:** el día en que sale. ¿Trabaja de noche? Elija el día siguiente.
4. **Hora de fin:** la hora en que sale.
5. **Id externo:** es un código para el sistema. Déjelo como está.
6. **Estado:** está explicado más abajo. Puede quedar **Sin estado**.
7. **Guardar:** haga clic aquí al final.

¿La persona tiene hora de almuerzo? Haga **dos agendas**: una antes y otra después del almuerzo.

> Dos agendas de la misma persona **no pueden estar a la misma hora**. El sistema avisa y no guarda.

![La ventana para hacer una agenda, con los números del 1 al 7](schedule-form-wide.png)

## Estado: ¿qué quiere decir?

- **Sin estado:** la agenda vale normalmente.
- **Publicado:** el horario ya se divulgó.
- **Confirmado:** la persona dijo que viene.
- **Cancelado:** el horario **ya no vale**. Queda tachado, y la persona no recibe recordatorio.

## Cómo cambiar o eliminar una agenda

1. Haga clic en la franja de la agenda.
2. Para cambiarla, modifique lo que quiera y haga clic en **Guardar**.
3. Para eliminarla, haga clic en **Eliminar** y después en **Confirmar**.

## Cómo generar la escala de varios días

Haga clic en **Generar escala** y siga los números de la figura:

1. **Colaboradores:** elija una o más personas.
2. **Desde** y **Hasta:** el primer y el último día.
3. **Modelo:** **Día con intervalo** tiene pausa. **Turno continuo** no tiene. **Turno de noche** termina el día siguiente.
4. **Inicio** y **Fin:** las horas de entrar y de salir.
5. **Días de trabajo:** los verdes son de trabajo. Los otros son libres. Haga clic para cambiar.
6. **Estado de las agendas:** puede quedar **Sin estado**.

![La pantalla para generar la escala, con los números del 1 al 6](schedule-generate-wide.png)

## Revise y envíe

1. **Vista previa:** vea cómo va a quedar la escala.
2. **Enviar:** haga clic aquí al final. Si no envía, nada se guarda.

¿Ya hay una agenda a la misma hora? La nueva aparece en **naranja**. El sistema **no la envía** y deja la anterior como está.

> El sistema **no conoce los feriados**. Si es día libre, elimine después la agenda de ese día.

![La vista previa de la escala, con los números 1 y 2](schedule-preview-wide.png)

## Cómo cambiar o eliminar varias juntas

1. Haga clic en el botón **Seleccionar agendas**.
2. Haga clic en cada agenda que quiera.
3. **Editar selección:** cambia la hora o el estado de todas. Guarde al final.
4. **Eliminar selección:** quita todas las elegidas.

![Tres agendas seleccionadas, con los números del 1 al 4](schedule-select-wide.png)

## Cómo limpiar la escala

Haga clic en **Limpiar la escala** y elija:

1. **Las agendas que empiezan en un período:** quita solo los días que usted elija.
2. **La escala entera:** quita **todo**, hasta los meses que ya pasaron.
3. **Limpiar:** haga clic aquí para eliminar.

> **¡Cuidado!** No se puede deshacer. Si tiene dudas, haga clic antes en **Exportar CSV** para guardar una copia del mes.

![La ventana para limpiar la escala, con los números del 1 al 3](schedule-clear-wide.png)

## Cómo importar de un archivo

Úselo solo si su empresa hace la escala en **otro sistema**. Pida el archivo a quien lo cuida: la pantalla muestra cómo tiene que ser.

1. **Elegir el archivo:** tome el archivo de su computadora. Todavía no cambia nada.
2. **Eliminar las agendas:** déjelo en **Solo de los colaboradores del archivo**.
3. **Revise:** el sistema cuenta lo que va a cambiar, crear y eliminar.
4. **Aplicar:** haga clic aquí para guardar.

> **¡Cuidado!** En los días del archivo, el sistema **elimina** las agendas que no están en él. Con **De todos los colaboradores**, se eliminan hasta las de quien no está en el archivo.

![La pantalla para importar, con los números del 1 al 4](schedule-import-wide.png)

<!-- only: system successfactors -->

## ¿No puede cambiarla?

¿Apareció el aviso **Agenda sincronizada con WFS**? La escala de esa persona viene de **WFS**, otro sistema de su empresa. Cámbiela allá.

<!-- end -->

## Dónde más aparece

La escala también está en la pantalla de cada persona. Ábrala en [Colaborador](#employee) y haga clic en **Escala**.

¿Quiere avisar a las personas que la escala cambió? Envíe un aviso en [Notificaciones](#notifications).
