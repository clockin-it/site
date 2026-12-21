# Grupo de Colaboradores

Un grupo junta a **varias personas** para darles la **misma regla de marcaje**, de una sola vez. Usted cambia en un lugar y vale para todas.

> Ejemplo: todos en la Tienda Centro van a marcar en el Kiosk. En vez de cambiar persona por persona, usted hace **un grupo** de la Tienda Centro.

## Cómo abrirlo

1. En el menú de la izquierda, haga clic en **Registro**.
2. Haga clic en **Grupo de Colaboradores**.
3. ¡Listo! La lista de grupos se abrió.

![El botón Grupo de Colaboradores, en el menú de la izquierda](group-open.png)

## La lista de grupos

1. **Nombre:** escriba aquí para buscar un grupo.
2. **Crear:** hace un grupo nuevo.
3. **Lápiz:** cambia el grupo.
4. **Ojo:** solo muestra el grupo, sin cambiar nada.
5. **Basurero:** borra el grupo.

> Solo quien es **Admin. RR. HH.** puede crear, cambiar y borrar. Quien es **RR. HH.** solo puede mirar.

![La lista de grupos, con los números del 1 al 5](group-list-wide.png)

## Cómo crear un grupo

Haga clic en **Crear** y siga los números de la figura:

1. **Nombre:** póngale un nombre fácil, como "Tienda Centro".
2. **Tipo de grupo:** elija quién entra en el grupo.
3. **Configuración de Marcaje:** elija las reglas del grupo.
4. **Guardar:** haga clic aquí al final. Si no guarda, el grupo no existe.

![La pantalla para crear un grupo, con los números del 1 al 4](group-create-wide.png)

## Tipo de grupo: ¿quién entra?

- **Colaboradores:** las personas que usted elija, una por una.
- **Gerentes:** las personas que **tienen ese gerente**. El propio gerente no entra.
- **Departamentos**, **Unidades Organizacionales**, **Empresas** o **Marcas:** todos los que trabajan ahí. Vea en [Departamento](#department), [Unidad Organizacional](#organizational-unit), [Compañía](#company) y [Marca](#brand).
- **Todo Grupo Empresarial:** todas las personas. No necesita elegir nada más.
- **Múltiple:** mezcla varios tipos en el mismo grupo.

![Las opciones del Tipo de grupo](group-types.png)

## Elija quién entra

1. ¿Eligió el tipo? Aparece **un campo nuevo** debajo de él.
2. Haga clic en ese campo.
3. Haga clic en quien va a entrar. Puede ser más de uno.

> Cada persona, departamento, empresa o marca solo se puede elegir en **un grupo**. Si ya está en otro, el sistema avisa y no guarda.

![El campo nuevo que aparece después de elegir el tipo](group-people-wide.png)

## Las reglas del grupo

La Configuración de Marcaje del grupo tiene **las mismas opciones** que el Grupo Empresarial. Lo que usted configura aquí vale solo para quien está en el grupo:

- **Flecha azul (Heredar):** **no está configurado en este grupo**. Vale el siguiente grupo de la persona, si tiene otro.
- **Marca verde (Activo):** esta configuración está **activa** en el grupo.
- **X roja (Inactivo):** esta configuración está **desactivada** en el grupo.
- **Lápiz (Sobrescribir):** configurar aquí. Elija la opción justo debajo.

> ¿Quiere saber qué hace cada opción? Está todo explicado en [Grupo Empresarial](#holding).

## ¿Quién manda?

Vale la configuración que está **más arriba** en esta lista:

<ol class="ladder">
<li><span><strong><a href="#holding">Grupo Empresarial.</a></strong> <strong>Manda en todo.</strong> Lo que está configurado allí vale para todos.</span></li>
<li><span><strong><a href="#employee">Colaborador.</a></strong> Vale solo para esa persona, y <strong>le gana al grupo</strong>.</span></li>
<li><span><strong>Grupo de Colaboradores</strong> (esta pantalla). Se usa en lo que no está configurado en los dos de arriba.</span></li>
</ol>

> ¿Cambió el grupo y no pasó nada? Esa opción ya está configurada más arriba. Mire el **Grupo Empresarial** y después el registro de la **persona**.

## ¿Y si la persona está en dos grupos?

Puede pasar: Juan está en el grupo de su departamento y también en el grupo de la empresa. Vale el grupo **más cercano a la persona**, el que está más arriba en esta lista:

<ol class="ladder ladder-flat">
<li><span>Grupo de <strong>Colaboradores</strong>, con el nombre de la persona</span></li>
<li><span>Grupo de su <strong>Gerente</strong></span></li>
<li><span>Grupo del <strong>Departamento</strong></span></li>
<li><span>Grupo de la <strong>Unidad Organizacional</strong></span></li>
<li><span>Grupo de la <strong>Empresa</strong></span></li>
<li><span>Grupo de la <strong>Marca</strong></span></li>
<li><span><strong>Todo Grupo Empresarial</strong></span></li>
</ol>

| Grupo del departamento | Grupo de la empresa | ¿Juan puede marcar por la web? |
| --- | --- | --- |
| **✕ Inactivo** | ✓ Activo | **No.** El departamento está más cerca de él. |
| ↓ Heredar | **✓ Activo** | **Sí.** No está configurado en el departamento. |

> **¡Cuidado con los nombres!** La pantalla **Grupo Empresarial** es la **más fuerte** de todas. El tipo de grupo **Todo Grupo Empresarial** es el **más débil**: solo vale en lo que no está configurado en ningún otro lugar. Es ideal para la regla general de la casa, que puede tener excepciones.

## Cómo cambiar un grupo

1. En la lista, haga clic en el **lápiz** del grupo.
2. Cambie lo que quiera.
3. Haga clic en **Guardar**.

## Cómo borrar un grupo

1. En la lista, haga clic en el **basurero** del grupo.
2. El sistema pregunta si está seguro. Lea el aviso y confirme.

Las personas **no** se borran. Solo dejan de seguir las reglas de ese grupo.

> **¡Cuidado!** El grupo también dice quién puede usar un [Kiosk](#kiosk). Si un Kiosk usa el grupo borrado, quien estaba solo en él **ya no puede marcar** en ese Kiosk.
