const SimpleStorage = artifacts.require("SimpleStorage");

contract("SimpleStorage", (accounts) => {
  let instance;

  before(async () => {
    instance = await SimpleStorage.deployed();
  });

  it("should return 0 as initial value", async () => {
    const value = await instance.get();
    assert.equal(value.toNumber(), 0);
  });

  it("should store a value correctly", async () => {
    await instance.set(42);
    const value = await instance.get();
    assert.equal(value.toNumber(), 42);
  });

  it("should increment value by 1", async () => {
    await instance.set(10);
    await instance.increment();
    const value = await instance.get();
    assert.equal(value.toNumber(), 11);
  });

  it("should store name and age correctly", async () => {
    await instance.setProfile("Ahmed", 21);
    const name = await instance.name();
    const age = await instance.age();
    assert.equal(name, "Ahmed");
    assert.equal(age.toNumber(), 21);
  });

  it("should update lastSender correctly", async () => {
    await instance.set(99, { from: accounts[1] });
    const sender = await instance.lastSender();
    assert.equal(sender, accounts[1]);
  });
});