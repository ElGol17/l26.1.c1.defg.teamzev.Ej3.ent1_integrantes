import Cl_mPersona from "./Cl_mPersona.js";

export default class Cl_mGrupo {
    private personas: Cl_mPersona[] = [];

    agregarPersona(p: Cl_mPersona) {
        this.personas.push(p);
    }

    promedio(): number {
        if (this.personas.length === 0) return 0;
        const suma = this.personas.reduce((acc, p) => acc + p.edad, 0);
        return Math.round(suma / this.personas.length);
    }

    totalPersonas(): number {
        return this.personas.length;
    }
}