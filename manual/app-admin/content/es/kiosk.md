# Kiosk

El Kiosk es **un dispositivo que todos usan** para marcar, como una tablet en la pared de la entrada. La persona se para frente a él, y él reconoce su rostro. En esta pestaña usted crea los Kiosks y los cuida.

> Quien es **Admin. RR. HH.** o **RR. HH.** puede crear, cambiar y desactivar. El **gestor** no ve esta pestaña.

## Cómo abrirla

- **En el celular:** toque **Kiosk**, abajo.
- **En la computadora:** haga clic en **Kiosk**, al lado izquierdo.

Son los mismos Kiosks del Admin Web. Lo que usted cambia en uno aparece en el otro.

## La lista de Kiosks

1. **Más (+):** crea un Kiosk nuevo.
2. **Nombre:** haga clic en él para abrir el Kiosk.
3. **Estado:** dice cómo está el Kiosk.
4. **Lupa:** busca por el nombre, por el estado o por el tipo de dispositivo.

![La lista de Kiosks en la computadora, con los números del 1 al 4](kiosk-list-wide.png)

![La lista de Kiosks en el celular, con los números del 1 al 4](kiosk-list-phone.png)

## Estado: ¿qué quiere decir?

- **Emparejando:** espera que usted escriba el código en el dispositivo.
- **Expirado:** el código ya no vale. Usted necesita uno nuevo.
- **Activo:** está listo para usar.
- **Inactivo:** fue desactivado. Ya nadie marca en él.

## Cómo crear un Kiosk

Haga clic en el **más (+)** y siga los números de la figura. En el celular, es igual:

1. **Nombre del kiosk:** póngale el nombre del lugar, como "Recepción".
2. **Empresa:** la empresa donde está el dispositivo.
3. **Grupos de colaboradores:** quién puede marcar en él. Elija por lo menos uno.
4. **Informe de fraude:** déjelo en **Heredar**. Está explicado más abajo.
5. **Zona horaria:** la hora del lugar. Deje **Usar la de la empresa** si es la misma hora.
6. **Crear kiosk:** haga clic aquí al final.

¿No tiene un grupo? Se crea en el **Admin Web**, en **Grupo de Colaboradores**.

![La pantalla para crear un Kiosk, con los números del 1 al 6](kiosk-create-wide.png)

## Cómo conectar el dispositivo al Kiosk

Después de crearlo, aparece un **código**. Él conecta el dispositivo al sistema. Eso se llama **emparejar**.

1. En el dispositivo, abra la aplicación del Kiosk.
2. Escriba la **Empresa**, igual que en la pantalla.
3. Escriba el **Código de emparejamiento**.
4. Espere. Cuando la pantalla muestre **Kiosk conectado**, haga clic en **Concluir**.

¿El dispositivo está lejos? Haga clic en **Copiar código** y envíelo a quien lo tiene.

![La ventana con la Empresa y el Código de emparejamiento](kiosk-pairing.png)

## ¿La ventana del código se cerró, o el código venció?

El código vale por **1 hora**. Abra el Kiosk en la lista y mire el **primer botón**, al pie de la pantalla:

- **Emparejar**, con una cadena: muestra el mismo código de nuevo. Solo aparece en el dispositivo donde usted creó el Kiosk.
- **Generar nuevo código**, con una flecha que da la vuelta: hace otro código.

El código antiguo **deja de valer en ese momento**. Si el Kiosk está **Emparejando**, el sistema pregunta si usted está seguro.

![Un Kiosk Expirado, con el botón para generar un nuevo código al pie de la pantalla](kiosk-expired-wide.png)

## La pantalla del Kiosk

1. **Datos:** el nombre, el estado, el dispositivo, la empresa y las fechas.
2. **Código de administrador:** el código que abre los ajustes del dispositivo.
3. **Grupos:** quién puede marcar en él.
4. **Colaboradores:** las personas de esos grupos. Arrastre hacia arriba para verlas todas.
5. **Editar:** cambia el nombre, la empresa, los grupos, el informe de fraude y la zona horaria.
6. **Desactivar:** apaga el Kiosk para siempre.

¿Cambió algo en **Editar**? Haga clic en **Guardar cambios** al final.

![La pantalla del Kiosk en la computadora, con los números del 1 al 6](kiosk-view-wide.png)

![La pantalla del Kiosk en el celular, con los números del 1 al 6](kiosk-view-phone.png)

## ¿La persona no puede marcar? Revise

Busque su nombre en **Colaboradores**, en la pantalla del Kiosk:

- **No está ahí:** no está en ningún **grupo** de este Kiosk. Corríjalo en el **Admin Web**.
- **Bolita amarilla (Sin rostro):** falta registrar el rostro. Vea en [Cámara](#camera) o en [Foto](#photo).
- **Bolita roja (Bloqueado):** alguna regla no lo permite. Lo que está **tachado** es lo que falta. Vea en [Colaboradores](#employees).
- **Bolita verde (Liberado):** todo está bien. En el dispositivo, toque el **logo** y después **Sincronizar**, para que reciba las novedades.

## Código de administrador

Es una contraseña de **6 números**. Abre los ajustes **en el dispositivo**. Cada Kiosk ya nace con la suya.

- **Ojo:** muestra u oculta el código.
- **Dos hojas:** copia el código.
- **Flecha que da la vuelta:** hace un código nuevo.

Para usarlo: en el dispositivo, toque el **logo**, después **Administrar**, y escriba el código.

> **¡No los confunda!** El **Código de emparejamiento** conecta el dispositivo al sistema. El **Código de administrador** abre los ajustes del dispositivo. Dígaselo solo a quien cuida el Kiosk.

## Cómo cambiar el código de administrador

1. Haga clic en la **flecha que da la vuelta**, al lado del código.
2. Elija **Sin plazo** (vale siempre), **Días** u **Horas**.
3. ¿Eligió **Días** u **Horas**? Diga cuántos.
4. Haga clic en **Generar**. El código nuevo aparece.

El código antiguo todavía puede funcionar **por un tiempo**. La ventana dice hasta cuándo.

![La ventana para generar un nuevo código de administrador](kiosk-code-new.png)

## Informe de fraude

El Kiosk **siempre impide** el fraude, como usar la foto de otra persona. Esta opción solo dice si él **avisa** al sistema:

- **Heredar:** no está configurado en este Kiosk. Vale la regla de la empresa y de los grupos. Es lo mejor para casi todos.
- **Desactivado:** no avisa.
- **Activado:** avisa.
- **Activado, con la posición:** avisa y dice el lugar.

Los avisos aparecen en el **Admin Web**, en **Fraude de Marcación**.

## Cómo desactivar un Kiosk

Úselo cuando el dispositivo se rompió, se perdió o ya no se va a usar.

1. Abra el Kiosk.
2. Haga clic en **Desactivar**.
3. Lea el aviso. Dice hasta cuándo el dispositivo todavía funciona.
4. Haga clic en **Desactivar kiosk**.

> **¡Cuidado!** No se puede activar de nuevo. Para usar el dispositivo otra vez, **cree un Kiosk nuevo**. Los marcajes ya hechos **no** se eliminan.

![La ventana que pregunta si usted quiere desactivar el Kiosk](kiosk-off.png)
