import Cl_mPersona from "./Cl_mPersona.js";
export default class Cl_mGrupo {
    personas = [];
    agregarPersona(p) {
        this.personas.push(p);
    }
    promedio() {
        if (this.personas.length === 0)
            return 0;
        const suma = this.personas.reduce((acc, p) => acc + p.edad, 0);
        return Math.round(suma / this.personas.length);
    }
    totalPersonas() {
        return this.personas.length;
    }
}
//# sourceMappingURL=Cl_mGrupo.js.map