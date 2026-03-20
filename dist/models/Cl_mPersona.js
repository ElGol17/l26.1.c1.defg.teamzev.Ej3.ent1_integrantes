export default class Cl_mPersona {
    _edad;
    constructor({ edad } = { edad: 0 }) {
        this._edad = +edad;
    }
    get edad() {
        return this._edad;
    }
    set edad(valor) {
        this._edad = +valor;
    }
}
//# sourceMappingURL=Cl_mPersona.js.map