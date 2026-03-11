/**
 * 生成指定位数的数字ID（默认11位）
 * 格式：时间戳部分 + 随机数部分 + 序列号部分
 * @param {number} [length=11] - 指定ID的位数（必须 ≥ 序列号位数 + 4）
 * @param {number} [sequenceDigits=3] - 序列号位数（默认3位）
 * @returns {string} 返回指定位数的数字ID
 */
let lastTimestamp = 0;
let sequence = 0;

function generateDigitId(length = 11, sequenceDigits = 3) {
  // 参数校验
  if (length <= sequenceDigits) {
    throw new Error(`ID长度必须大于序列号位数（当前序列号位数=${sequenceDigits}）`);
  }

  const now = Date.now();
  const timestamp = Math.floor(now / 1000); // 秒级时间戳

  // 处理序列号
  if (timestamp === lastTimestamp) {
    sequence = (sequence + 1) % (10 ** sequenceDigits);
  } else {
    sequence = 0;
    lastTimestamp = timestamp;
  }

  // 计算各部分长度
  const randomDigits = Math.max(1, length - sequenceDigits - 4); // 随机数部分至少1位
  const timestampDigits = Math.max(1, length - sequenceDigits - randomDigits); // 剩余部分给时间戳

  // 生成各部分数据
  const timestampPart = (timestamp % (10 ** timestampDigits)).toString().padStart(timestampDigits, '0');
  const randomPart = Math.floor(Math.random() * (9 * (10 ** (randomDigits - 1)))) + (10 ** (randomDigits - 1));
  const sequencePart = sequence.toString().padStart(sequenceDigits, '0');

  // 组合ID
  const id = timestampPart + randomPart.toString().padStart(randomDigits, '0') + sequencePart;

  // 最终校验长度（防止计算误差）
  return id.slice(0, length);
}

module.exports = generateDigitId;