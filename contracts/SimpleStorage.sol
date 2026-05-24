// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint public value;
    string public name;
    uint public age;

    address public lastSender;

    event ValueChanged(address indexed sender, uint newValue);

    function set(uint _value) public {
        value = _value;
        lastSender = msg.sender;
        emit ValueChanged(msg.sender, _value);
    }

    function get() public view returns (uint) {
        return value;
    }

    function setProfile(string memory _name, uint _age) public {
        name = _name;
        age = _age;
    }

    function increment() public {
        value += 1;
        lastSender = msg.sender;
        emit ValueChanged(msg.sender, value);
    }
}