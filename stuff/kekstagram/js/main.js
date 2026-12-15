'use strict';

/* Function to get random positive between two numbers
------------------------------------ */
const getRandomInteger = function (min, max) {
  const toMinNum = Number(min);
  const toMaxNum = Number(max);

  if (toMinNum >= 0 && toMaxNum >= 1) {
    const result = Math.random() * (toMaxNum - toMinNum) + toMinNum;
    return Math.round(result);
  }

  throw ('Both parameters must be filled with positive numbers. The first is greater than or equal to 0, the second is greater than or equal to 1.');
};


/* Function to check max string length
------------------------------------ */
const getMaxStringLength = function(string, length) {
  const toString = String(string);
  const toNum = Number(length);

  const checkFields = function(str, num) {
    if (str !== '' && num !== '' && num !== 0, !isNaN(num)) { return true; }

    throw('Both parameters must be filled. First parameter must be not empty string. Second is a positive number.');
  };

  if (checkFields(toString, toNum) && toString.length <= toNum) { return true; }
  return false;
};
