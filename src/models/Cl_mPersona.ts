export default class Cl_mPersona {
    private _edad: number;

    constructor({ edad }: { edad: number } = { edad: 0 }) {
        this._edad = +edad;
    }

    get edad(): number {
        return this._edad;
    }

    set edad(valor: number) {
        this._edad = +valor;
    }
    }