export default class Cl_vGrupoBootstrap {
    lblPromedio;
    lblTotal;
    btNuevaPersona;
    constructor() {
        this.lblPromedio = document.getElementById("body_lblPromedio");
        this.lblTotal = document.getElementById("body_lblTotal");
        this.btNuevaPersona = document.getElementById("body_btNuevaPersona");
    }
    onNuevaPersona(callback) {
        this.btNuevaPersona.onclick = callback;
    }
    reportar(promedio, total) {
        this.lblPromedio.innerHTML = promedio.toString();
        this.lblTotal.innerHTML = total.toString();
    }
}
//# sourceMappingURL=Cl_vGrupoBootstrap.js.map