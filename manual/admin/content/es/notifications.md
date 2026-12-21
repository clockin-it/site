# Notificaciones

Una notificación es **un aviso que aparece en el celular** de la persona, como el "nuevo mensaje" de una aplicación de chat. En esta pantalla usted envía un aviso a una persona, a un equipo o a todos.

> Quien es **Admin. RR. HH.** o **RR. HH.** puede enviar. ¿No encontró el botón? Cambie el Perfil a **Completo** en el [Menú del usuario](#user-menu).

## Cómo abrirla

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Notificaciones**.
3. ¡Listo! La pantalla se abrió en **Enviar notificación**.

![El botón Notificaciones, en el menú de la izquierda](notifications-open.png)

En la parte de arriba hay dos pestañas:

- **Enviar notificación:** para enviar un aviso.
- **Eventos de push:** muestra qué cambió en los dispositivos que reciben avisos. **Push** es solo otro nombre para notificación.

## ¿Para quién es el aviso?

Siga los números de la figura:

1. **App de los colaboradores:** márquela. Las listas aparecen abajo.
2. **Todo el holding:** actívelo para enviar a **todos**. Las listas desaparecen.
3. **Listas:** elija por [Marca](#brand), [Compañía](#company), [Unidad Organizacional](#organizational-unit), [Departamento](#department), [Colaborador](#employee) o [Grupo de Colaboradores](#employees-group).
4. **Gerentes:** elija un gerente para avisar a su **equipo**.

![Para quién es el aviso, con los números del 1 al 4](notifications-who-wide.png)

> **¡Cuidado!** Las listas **se suman**. Si usted elige la empresa Tienda Centro y a Ana, lo recibe la tienda **entera** y también Ana. ¿Quiere avisar solo a Ana? Elija solo a Ana.

## Cómo avisar a un equipo

- El gerente **no lo recibe**. ¿Quiere avisar también al gerente? Ponga su nombre en **Colaboradores**.
- **Incluir todo el equipo de abajo:** desactivado, lo recibe solo quien responde directo al gerente. Activado, lo reciben todos los que están debajo de él, hasta el último.

## Solo un dispositivo, o el Kiosk

1. **Colaborador:** en **Dispositivos específicos**, elija a la persona. Sus dispositivos aparecen.
2. **Dispositivos:** marque el dispositivo. Si dice **no recibe push**, el aviso no le llega.
3. **Kioscos:** déjelo **sin marcar**. El Kiosk todavía **no muestra** avisos en la pantalla.

![Los dispositivos de una persona y los Kioscos, con los números del 1 al 3](notifications-devices-wide.png)

## ¿Qué va en el aviso?

Baje la pantalla y siga los números de la figura:

1. **Alerta:** déjelo así. Con **Solo datos**, **nada aparece** para la persona.
2. **Título:** pocas palabras, como "Escala de diciembre".
3. **Texto:** el mensaje.
4. **URL de la imagen:** la dirección de una figura en internet. Si no tiene, déjelo vacío.
5. **Datos:** déjelo vacío. Es solo para quien hace la aplicación.
6. **Enviar:** haga clic aquí al final.

¿El botón **Enviar** está apagado? Lea la frase que está al lado: dice qué falta.

![Qué va en el aviso, con los números del 1 al 6](notifications-message-wide.png)

## Revise antes de enviar

Después de **Enviar**, aparece una ventana. El aviso **todavía no salió**.

1. Lea **para quién** es y **cuál** es el título.
2. ¿Está bien? Haga clic en **Enviar**. Ahora sí, sale.
3. ¿Está mal? Haga clic en **Cancelar** y corríjalo.

Después de enviarlo, **no se puede borrar** el aviso del celular de las personas.

![La ventana que pregunta si usted quiere enviar el aviso](notifications-confirm.png)

## ¿Salió?

Mire el mensaje que aparece al final de la pantalla:

- **Verde:** el aviso salió. Llega en unos **30 segundos**.
- **Rojo:** algo salió mal. Lea el motivo antes de intentarlo de nuevo.
- **Amarillo:** el sistema estaba ocupado. Espere un poco y envíelo de nuevo. Alguien puede recibirlo dos veces.

¿Está verde? **No haga clic en Enviar de nuevo**: el aviso saldría otra vez. La pantalla sigue llena, pero el aviso ya salió.

> Esta pantalla **no guarda** los avisos enviados, ni dice quién los leyó.

## ¿La persona no lo recibió? Revise

1. En la aplicación, en **Configuración**, ¿las **Notificaciones** están activadas?
2. ¿El **celular** deja que la aplicación muestre avisos? Mire en los ajustes del celular.
3. ¿Usa el **navegador**? Tiene que entrar con **Mantente conectado** y dejar que el navegador muestre avisos.
4. ¿Dos personas usan el **mismo navegador**? Si las dos tienen las notificaciones activadas, **ninguna** lo recibe.
5. ¿El **Status** de la persona está **Activo** en [Colaborador](#employee)? Quien está inactivo no lo recibe.

La aplicación de la computadora con **Windows** o **Linux** no recibe avisos.

## Eventos de push

Cada dispositivo tiene una **dirección** para recibir avisos, como una casa tiene una dirección para recibir cartas. Aquí se llama **FID**. Esta lista muestra qué pasó con cada dirección. **No** muestra los avisos que usted envió.

1. **Evento:** muestra solo un tipo de evento.
2. **Añadir filtro:** busca también por el FID, la plataforma o la fecha.
3. **Columnas:** elige qué columnas aparecen.
4. **Exportar:** descarga la lista, para abrirla en una hoja de cálculo.

**Colector** es el dispositivo. **App individual** es la aplicación de una persona. Si aparece el nombre de un [Kiosk](#kiosk), haga clic en él para abrirlo.

![La lista de eventos, con los números del 1 al 4](notifications-events-wide.png)

## ¿Qué quiere decir cada evento?

- **FID recibido:** el dispositivo recibió una dirección.
- **Notificaciones activadas:** la persona activó los avisos en la aplicación.
- **Notificaciones desactivadas:** la persona los desactivó. Ya **no los recibe**.
- **FID transferido con prueba:** la dirección pasó del acceso antiguo al nuevo. Todo está bien.
- **FID invalidado por FCM:** la dirección dejó de valer, como cuando la persona borra la aplicación. Si todavía la usa, solo tiene que abrirla.
- **Colector antiguo sin prueba** (amarillo): la persona entró de nuevo, y el sistema no pudo confirmar el acceso antiguo.
- **Intento de tomar el push** (rojo): otro acceso intentó usar la dirección de este dispositivo. El sistema **no lo permitió**.

Usted no tiene que hacer nada aquí: la lista es solo para mirar. Nadie cambia ni borra un evento.
