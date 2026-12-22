import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateRiskExercise,
  computeRecoveryPercent,
  hasValidationErrors,
  validateStudyInquiry,
} from './riskMath';

test('calculateRiskExercise computes illustrative capital risk and unit sizing accurately', () => {
  const result = calculateRiskExercise({
    practiceBalance: 10000,
    riskPercent: 1,
    stopDistancePoints: 20,
    valuePerPoint: 1,
  });

  assert.equal(result.valid, true);
  assert.equal(result.riskAmount, 100);
  assert.equal(result.illustrativeUnits, 5);
  assert.equal(result.balanceAfterTenPercentDrawdown, 9000);
  assert.equal(result.recoveryPercentForTenPercentLoss, 11.1);
  assert.equal(result.lossBufferToTenPercent, 10);
  assert.equal(result.lossBufferToTwentyPercent, 22);
});

test('calculateRiskExercise shows asymmetric recovery after 5 consecutive losses at 2%', () => {
  const result = calculateRiskExercise({
    practiceBalance: 5000,
    riskPercent: 2,
    stopDistancePoints: 25,
    valuePerPoint: 1,
  });

  assert.equal(result.valid, true);
  assert.equal(result.riskAmount, 100);
  assert.equal(result.illustrativeUnits, 4);
  assert.equal(result.equityAfterFiveLosses, 4519.6);
  assert.equal(result.recoveryPercentForCustomFiveLosses, 10.6);
});

test('calculateRiskExercise rejects invalid or zero values cleanly', () => {
  assert.equal(
    calculateRiskExercise({
      practiceBalance: 0,
      riskPercent: 1,
      stopDistancePoints: 20,
      valuePerPoint: 1,
    }).valid,
    false,
  );
  assert.equal(
    calculateRiskExercise({
      practiceBalance: 10000,
      riskPercent: 30,
      stopDistancePoints: 20,
      valuePerPoint: 1,
    }).valid,
    false,
  );
  assert.equal(
    calculateRiskExercise({
      practiceBalance: 10000,
      riskPercent: 1,
      stopDistancePoints: -5,
      valuePerPoint: 1,
    }).valid,
    false,
  );
});

test('computeRecoveryPercent matches standard drawdown math', () => {
  assert.equal(computeRecoveryPercent(10), 11.1);
  assert.equal(computeRecoveryPercent(20), 25);
  assert.equal(computeRecoveryPercent(50), 100);
  assert.equal(computeRecoveryPercent(0), 0);
  assert.equal(computeRecoveryPercent(100), 0);
});

test('validateStudyInquiry validates required fields and disclaimer acknowledgment', () => {
  const invalidErrors = validateStudyInquiry({
    fullName: 'A',
    email: 'invalid-email',
    topic: 'মার্কেট স্ট্রাকচার',
    message: 'Hi',
    acknowledgedDisclaimer: false,
  });

  assert.equal(hasValidationErrors(invalidErrors), true);
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.message);
  assert.ok(invalidErrors.acknowledgedDisclaimer);

  const validErrors = validateStudyInquiry({
    fullName: 'তারিক হাসান',
    email: 'tariq@example.com',
    topic: 'ঝুঁকি-সচেতনতা',
    message: 'আমি রিস্ক সাইজিং নিয়ে বিস্তারিত স্টাডি গাইডটি পড়তে চাই।',
    acknowledgedDisclaimer: true,
  });

  assert.equal(hasValidationErrors(validErrors), false);
});
