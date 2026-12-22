export interface RiskExerciseInput {
  practiceBalance: number;
  riskPercent: number;
  stopDistancePoints: number;
  valuePerPoint: number;
}

export interface RiskExerciseResult {
  valid: boolean;
  error?: string;
  riskAmount: number;
  illustrativeUnits: number;
  lossBufferToTenPercent: number;
  lossBufferToTwentyPercent: number;
  balanceAfterTenPercentDrawdown: number;
  recoveryPercentForTenPercentLoss: number;
  recoveryPercentForCustomFiveLosses: number;
  equityAfterFiveLosses: number;
}

export function calculateRiskExercise(input: RiskExerciseInput): RiskExerciseResult {
  const { practiceBalance, riskPercent, stopDistancePoints, valuePerPoint } = input;

  if (!Number.isFinite(practiceBalance) || practiceBalance <= 0 || practiceBalance > 10_000_000) {
    return {
      valid: false,
      error: 'অনুগ্রহ করে ১ থেকে ১,০০,০০,০০০-এর মধ্যে একটি অনুশীলন ব্যালেন্স লিখুন।',
      riskAmount: 0,
      illustrativeUnits: 0,
      lossBufferToTenPercent: 0,
      lossBufferToTwentyPercent: 0,
      balanceAfterTenPercentDrawdown: 0,
      recoveryPercentForTenPercentLoss: 0,
      recoveryPercentForCustomFiveLosses: 0,
      equityAfterFiveLosses: 0,
    };
  }

  if (!Number.isFinite(riskPercent) || riskPercent <= 0 || riskPercent > 25) {
    return {
      valid: false,
      error: 'প্রতি উদাহরণে ঝুঁকির হার ০.১% থেকে ২৫%-এর মধ্যে হতে হবে।',
      riskAmount: 0,
      illustrativeUnits: 0,
      lossBufferToTenPercent: 0,
      lossBufferToTwentyPercent: 0,
      balanceAfterTenPercentDrawdown: 0,
      recoveryPercentForTenPercentLoss: 0,
      recoveryPercentForCustomFiveLosses: 0,
      equityAfterFiveLosses: 0,
    };
  }

  if (!Number.isFinite(stopDistancePoints) || stopDistancePoints <= 0) {
    return {
      valid: false,
      error: 'ইনভ্যালিডেশন দূরত্ব শূন্যের চেয়ে বেশি হতে হবে।',
      riskAmount: 0,
      illustrativeUnits: 0,
      lossBufferToTenPercent: 0,
      lossBufferToTwentyPercent: 0,
      balanceAfterTenPercentDrawdown: 0,
      recoveryPercentForTenPercentLoss: 0,
      recoveryPercentForCustomFiveLosses: 0,
      equityAfterFiveLosses: 0,
    };
  }

  if (!Number.isFinite(valuePerPoint) || valuePerPoint <= 0) {
    return {
      valid: false,
      error: 'প্রতি পয়েন্টের ইউনিট মান শূন্যের চেয়ে বেশি হতে হবে।',
      riskAmount: 0,
      illustrativeUnits: 0,
      lossBufferToTenPercent: 0,
      lossBufferToTwentyPercent: 0,
      balanceAfterTenPercentDrawdown: 0,
      recoveryPercentForTenPercentLoss: 0,
      recoveryPercentForCustomFiveLosses: 0,
      equityAfterFiveLosses: 0,
    };
  }

  const riskFraction = riskPercent / 100;
  const riskAmount = practiceBalance * riskFraction;
  const illustrativeUnits = riskAmount / (stopDistancePoints * valuePerPoint);

  const lossBufferToTenPercent = Math.max(
    1,
    Math.floor(Math.log(0.9) / Math.log(1 - riskFraction) + 1e-9),
  );
  const lossBufferToTwentyPercent = Math.max(
    1,
    Math.floor(Math.log(0.8) / Math.log(1 - riskFraction) + 1e-9),
  );

  const balanceAfterTenPercentDrawdown = practiceBalance * 0.9;
  const recoveryPercentForTenPercentLoss = (1 / 0.9 - 1) * 100;

  const equityAfterFiveLosses = practiceBalance * Math.pow(1 - riskFraction, 5);
  const recoveryPercentForCustomFiveLosses =
    equityAfterFiveLosses > 0
      ? ((practiceBalance - equityAfterFiveLosses) / equityAfterFiveLosses) * 100
      : 0;

  return {
    valid: true,
    riskAmount: roundTo(riskAmount, 2),
    illustrativeUnits: roundTo(illustrativeUnits, 2),
    lossBufferToTenPercent,
    lossBufferToTwentyPercent,
    balanceAfterTenPercentDrawdown: roundTo(balanceAfterTenPercentDrawdown, 2),
    recoveryPercentForTenPercentLoss: roundTo(recoveryPercentForTenPercentLoss, 1),
    recoveryPercentForCustomFiveLosses: roundTo(recoveryPercentForCustomFiveLosses, 1),
    equityAfterFiveLosses: roundTo(equityAfterFiveLosses, 2),
  };
}

export function roundTo(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export interface StudyInquiryInput {
  fullName: string;
  email: string;
  topic: string;
  message: string;
  acknowledgedDisclaimer: boolean;
}

export interface StudyInquiryErrors {
  fullName?: string;
  email?: string;
  message?: string;
  acknowledgedDisclaimer?: string;
}

export function validateStudyInquiry(input: StudyInquiryInput): StudyInquiryErrors {
  const errors: StudyInquiryErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'অনুগ্রহ করে আপনার নাম লিখুন (কমপক্ষে ২টি অক্ষর)।';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'আপনি কোন বিষয়টি নিয়ে শিখতে চান তা কমপক্ষে ১০টি অক্ষরে লিখুন।';
  }

  if (!input.acknowledgedDisclaimer) {
    errors.acknowledgedDisclaimer =
      'অনুগ্রহ করে নিশ্চিত করুন যে Alpha Qx একটি শিক্ষামূলক কমিউনিটি এবং কোনো আর্থিক পরামর্শ দেয় না।';
  }

  return errors;
}

export function hasValidationErrors(errors: StudyInquiryErrors): boolean {
  return Object.keys(errors).length > 0;
}

export interface DrawdownRow {
  drawdownPercent: number;
  recoveryPercent: number;
  note: string;
}

export const DRAWDOWN_RECOVERY_TABLE: DrawdownRow[] = [
  { drawdownPercent: 5, recoveryPercent: 5.3, note: 'সহনীয় ওঠানামা' },
  { drawdownPercent: 10, recoveryPercent: 11.1, note: 'নিয়মিত পর্যালোচনার সীমা' },
  { drawdownPercent: 20, recoveryPercent: 25.0, note: 'বিরতি ও পদ্ধতি যাচাই' },
  { drawdownPercent: 30, recoveryPercent: 42.9, note: 'কঠিন পুনরুদ্ধার অনুপাত' },
  { drawdownPercent: 50, recoveryPercent: 100.0, note: 'ব্যালেন্স দ্বিগুণ করতে হয়' },
];

export function computeRecoveryPercent(drawdownPercent: number): number {
  if (drawdownPercent <= 0 || drawdownPercent >= 100) return 0;
  return roundTo((1 / (1 - drawdownPercent / 100) - 1) * 100, 1);
}
