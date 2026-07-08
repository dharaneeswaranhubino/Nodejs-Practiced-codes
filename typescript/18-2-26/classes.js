// "use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
// // console.log("sudhakar");
// //# sourceMappingURL=classes.js.map
var User = /** @class */ (function () {
    function User(id, name) {
        var _this = this;
        this.greet = function () {
            return _this.name;
        };
        this.id = id;
        this.name = name;
    }
    return User;
}());
var user = new User(1, "Dharani");
console.log(user);
console.log(user.greet());
console.log(user.id);
console.log(user.name);
