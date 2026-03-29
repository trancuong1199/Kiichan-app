// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

contract Counter {
    uint256 public number;

    event NumberSet(uint256 newNumber);
    event Incremented(uint256 newValue);

    function setNumber(uint256 newNumber) public {
        number = newNumber;
        emit NumberSet(newNumber);
    }

    function increment() public {
        number++;
        emit Incremented(number);
    }

    function getCounter() public view returns (uint256) {
        return number;
    }
}
