const msg = "Hello, World!";
const count = 1000000;

let i = 0;

const obj = {
  get prop() {
    if (++i > count) return;

    console.log(msg);
    return msg;
  },
  set prop(value) {
    if (++i > count) return;

    console.log(value);
    if (i % 500 !== 0)
      obj.prop = obj.prop;
    else
      queueMicrotask(() => obj.prop = obj.prop);  // Stack overflow対策
  }
}

obj.prop = obj.prop;
