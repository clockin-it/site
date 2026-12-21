# Kiosk

El Kiosk es **un dispositivo que todos usan** para marcar, como una tableta en la pared de la entrada. La persona se para frente a él, y él reconoce su rostro. En esta pantalla usted crea los Kiosks y dice quién puede usar cada uno.

> Quien es **Admin. RR. HH.** o **RR. HH.** puede crear, cambiar y desactivar.

## Cómo abrirla

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Kiosk**.
3. ¡Listo! La lista de Kiosks se abrió.

![El botón Kiosk, en el menú de la izquierda](kiosk-open.png)

## La lista de Kiosks

1. **Nombre:** escriba aquí para buscar un Kiosk.
2. **Crear:** hace un Kiosk nuevo.
3. **Lápiz:** cambia el Kiosk.
4. **Ojo:** muestra todo sobre el Kiosk.

![La lista de Kiosks, con los números del 1 al 4](kiosk-list-wide.png)

La columna **Status** dice cómo está el Kiosk:

- **Emparejando:** espera que usted escriba el código en el dispositivo.
- **Vencido:** el código ya no vale. Usted necesita uno nuevo.
- **Activo:** está listo para usar.
- **Inactivo:** fue desactivado. Ya nadie marca en él.

## Cómo crear un Kiosk

Haga clic en **Crear** y siga los números de la figura:

1. **Nombre:** póngale el nombre del lugar, como "Recepción".
2. **Empresa:** la empresa donde está el dispositivo.
3. **Grupos de Colaboradores:** quién puede marcar en él.
4. **Zona Horaria:** la hora del lugar. Deje **Usar la de la empresa** si es la misma hora.
5. **Informe de fraude:** déjelo en la **flecha azul**. Está explicado más abajo.
6. **Guardar:** haga clic aquí al final. Si no guarda, el Kiosk no existe.

> **¡Cuidado!** Sin ningún grupo, el Kiosk se crea, pero **nadie puede marcar en él**. ¿Todavía no tiene un grupo? Vea [Grupo de Colaboradores](#employees-group).

![La pantalla para crear un Kiosk, con los números del 1 al 6](kiosk-create-wide.png)

## Cómo conectar el dispositivo al Kiosk

Después de guardar, aparece un **código**. Él conecta el dispositivo al sistema. Eso se llama **emparejar**.

1. En el dispositivo, abra la aplicación del Kiosk.
2. Escriba la **Empresa**, igual que en la pantalla.
3. Escriba el **Código de emparejamiento**.
4. Espere. Cuando la pantalla muestre **Kiosk conectado**, haga clic en **Concluir**.

> ¿El dispositivo está lejos? Haga clic en **Copiar código** y envíelo a quien lo tiene.

![La ventana con la Empresa y el Código de emparejamiento](kiosk-pairing.png)

## ¿El código venció o desapareció?

El código vale por **1 hora**, y solo aparece en esa ventana. Si la ventana se cerró o el código venció, haga otro:

1. En la lista, haga clic en el **ojo** del Kiosk.
2. Haga clic en **Generar código nuevo**.
3. Escriba el código nuevo en el dispositivo.

> El código antiguo **deja de valer en ese momento**. El botón solo aparece mientras el Kiosk está **Emparejando** o **Vencido**. Si el Kiosk está **Emparejando**, el sistema pregunta si está seguro: haga clic en **Generar código nuevo** otra vez.

![El botón Generar código nuevo, en un Kiosk Vencido](kiosk-expired-wide.png)

## La pantalla del Kiosk

Haga clic en el **ojo**, en la lista, para ver:

1. **Desactivar:** apaga el Kiosk para siempre.
2. **Editar:** cambia el nombre, la empresa, los grupos, la zona horaria y el informe de fraude.
3. **Información Básica:** el nombre, el dispositivo, la empresa y los grupos.
4. **Código de administrador:** el código que abre los ajustes del dispositivo.
5. **Colaboradores Vinculados:** las personas de los grupos de este Kiosk.

![La pantalla del Kiosk, con los números del 1 al 5](kiosk-view-wide.png)

Al final de la pantalla están los **Eventos de push** de este Kiosk. Vea qué quieren decir en [Notificaciones](#notifications).

## ¿Quién puede marcar?

Mire el **puntito** al lado del nombre, en **Colaboradores Vinculados**:

- **Verde (Liberado):** puede marcar en este Kiosk.
- **Amarillo (Sin biometría facial):** falta registrar su rostro.
- **Rojo (Bloqueado):** alguna regla no lo deja.

## La columna Situación

Cada dibujo dice una cosa sobre la persona. **Verde** quiere decir que está bien. **Rojo y tachado** es lo que falta. Pase el mouse por encima para leer el nombre. Siga los números de la figura:

1. **Sincronizable:** el Kiosk recibe a la persona. Solo está verde cuando el 2, el 3, el 5 y el 6 están bien. Si está tachado (**No sincronizable**), la persona no aparece en el dispositivo.
2. **Registro de marcaje habilitado:** la persona marca. Si está tachado (**Registro de marcaje deshabilitado por la empresa**), cámbielo en [Colaborador](#employee).
3. **Kiosk configurado:** el **Marcaje en Kiosk** está activo para ella en la Configuración de Marcaje. Si está tachado (**Kiosk no configurado**), manda primero el [Grupo Empresarial](#holding), después el Colaborador, después el grupo.
4. **Con biometría facial:** su rostro está registrado. Si está tachado (**Sin biometría facial**), registre el rostro en la pestaña **Face AId**, en la pantalla [Colaborador](#employee).
5. **Activo:** la persona está activa. Si está gris, con el dibujo de prohibido (**Inactivo**), ella está inactiva, o lo está su departamento, unidad, empresa, marca o grupo empresarial.
6. **Contrato activo:** la persona está contratada. **Amarillo** (**Registrado**): todavía no fue contratada; revise su **Contratado En**. **Rojo**: fue desvinculada o eliminada.

En la figura, **Maria** solo tiene el 4 tachado: falta el rostro, y su puntito es amarillo. **Pedro** tiene el 1 y el 3 tachados: el Marcaje en Kiosk no está activo para él.

![Las personas del Kiosk, con los números del 1 al 6 en los dibujos de la Situación](kiosk-people-wide.png)

## ¿La persona no puede marcar? Revise

1. ¿Está en uno de los **grupos** del Kiosk? Vea [Grupo de Colaboradores](#employees-group).
2. ¿Su **Registro de marcaje** está **Habilitado**? Vea [Colaborador](#employee).
3. ¿El **Marcaje en Kiosk** está encendido para ella? Primero manda el [Grupo Empresarial](#holding), después el Colaborador, después el grupo.
4. ¿Su **rostro** está registrado? Mire la pestaña **Face AId**, en la pantalla [Colaborador](#employee).
5. ¿Lo arregló ahora? En el dispositivo, toque el **logo** y después **Sincronizar**. Así recibe las novedades.

## Código de administrador

Es una clave de **6 números**. Abre el menú y los ajustes **en el dispositivo**. Cada Kiosk tiene la suya.

1. **Ojo:** muestra u oculta el código.
2. **Copiar código:** lo copia para que usted lo pegue en otro lugar.
3. **Generar nuevo código de administrador:** cambia el código.

Para usarlo: en el dispositivo, toque el **logo**, después **Administrar**, y escriba el código.

> **¡No los confunda!** El **Código de emparejamiento** conecta el dispositivo al sistema. El **Código de administrador** abre los ajustes del dispositivo. Dígalo solo a quien cuida el Kiosk.

![El Código de administrador, con los números del 1 al 3](kiosk-code-wide.png)

## Cómo cambiar el código de administrador

1. Haga clic en **Generar nuevo código de administrador**.
2. Elija **Sin vencimiento** (vale siempre) o **Vence en** (vale por un tiempo).
3. ¿Eligió **Vence en**? Diga cuántas **Horas** o **Días**.
4. Haga clic en **Generar**. El código nuevo aparece.

> El código antiguo todavía puede funcionar **por un tiempo**, hasta que el dispositivo se actualice por internet. Con plazo **0**, el código ya nace vencido y no abre nada.

![La ventana para generar un nuevo código de administrador](kiosk-code-new.png)

## Informe de fraude

El Kiosk **siempre impide** el fraude, como usar la foto de otra persona. Esta opción solo dice si **avisa** al sistema. Los avisos aparecen en [Fraude de Marcación](#punching-fraud).

- **Flecha azul (Heredar):** **no está configurado en este Kiosk**. Vale el siguiente de la lista de abajo.
- **Lápiz (Sobrescribir):** configurar aquí. Elija **Desactivado**, **Activado** o **Activado, con la posición**.

Vale la configuración que está **más arriba** en esta lista:

<ol class="ladder">
<li><span><strong><a href="#holding">Grupo Empresarial.</a></strong> <strong>Manda en todo.</strong> Lo que está configurado allí vale para todos los Kiosks.</span></li>
<li><span><strong>Kiosk</strong> (esta pantalla). Se usa si no está configurado en el Grupo Empresarial.</span></li>
<li><span><strong>Grupos vinculados al Kiosk.</strong> Si son varios, vale el informe <strong>más completo</strong>.</span></li>
<li><span>El grupo <strong>Todo Grupo Empresarial</strong>, de la pantalla <strong><a href="#employees-group">Grupo de Colaboradores.</a></strong> Es el más débil.</span></li>
</ol>

¿No está configurado en ningún lugar? Entonces queda **desactivado**.

> En la lista, **Heredar (activado)** quiere decir: no está configurado en este Kiosk, y lo que vale es "activado", que vino de otro lugar de la lista.

## El Kiosk no bloquea por la valla

El Kiosk se queda quieto en su lugar. Por eso, **nunca bloquea** el marcaje por la [Valla Virtual](#geofence). Tampoco muestra aviso de valla a la persona.

La opción **Geolocalización** del Marcaje en Kiosk dice si el dispositivo envía su lugar junto con el marcaje:

- **Inactivo:** el lugar no se guarda. En [Marcajes](#punching), la valla aparece como **No requerida**.
- **Activo:** el lugar se guarda, y el sistema revisa la valla **de la persona**. En [Marcajes](#punching), el marcaje aparece como **Dentro** o **Fuera**.

> ¿La Geolocalización está en **Activo**? Elija para esas personas la valla del lugar del Kiosk. Si su valla es de otro lugar, todo marcaje en el Kiosk aparece como **Fuera**.

## Cómo desactivar un Kiosk

Úselo cuando el dispositivo se rompió, se perdió o ya no se va a usar.

1. Abra el Kiosk con el **ojo**.
2. Haga clic en **Desactivar**.
3. Lea el aviso y haga clic en **Desactivar** otra vez.

> **¡Cuidado!** No se puede activar de nuevo. Para usar el dispositivo otra vez, **cree un Kiosk nuevo**. Los marcajes ya hechos **no** se borran: siguen en [Marcajes](#punching).

![La ventana que pregunta si quiere desactivar el Kiosk](kiosk-off.png)
