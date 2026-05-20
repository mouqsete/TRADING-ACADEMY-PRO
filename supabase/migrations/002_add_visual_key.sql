-- ============================================================
-- Migration 002: Add visual_key to exercises + backfill
-- ============================================================

-- Add column if not exists
ALTER TABLE public.exercises
ADD COLUMN IF NOT EXISTS visual_key text;

-- Backfill existing rows based on title
UPDATE public.exercises
SET visual_key = CASE
  WHEN lower(title) LIKE '%choch%' OR lower(title) LIKE '%change of character%' THEN 'choch'
  WHEN lower(title) LIKE '%bos%' OR lower(title) LIKE '%break of structure%' THEN 'bos'
  WHEN lower(title) LIKE '%order block%' THEN 'orderBlock'
  WHEN lower(title) LIKE '%fausse cassure%' OR lower(title) LIKE '%fakeout%' THEN 'fakeBreakout'
  WHEN lower(title) LIKE '%cassure%' THEN 'fakeBreakout'
  WHEN lower(title) LIKE '%liquidité%' OR lower(title) LIKE '%liquidite%' OR lower(title) LIKE '%liquidity%' THEN 'liquiditySweep'
  WHEN lower(title) LIKE '%risque%' OR lower(title) LIKE '%risk%' OR lower(title) LIKE '%rendement%' OR lower(title) LIKE '%stop loss%' OR lower(title) LIKE '%take profit%' THEN 'riskReward'
  WHEN lower(title) LIKE '%bougie%' OR lower(title) LIKE '%candlestick%' OR lower(title) LIKE '%japonaise%' THEN 'candlestickBasics'
  WHEN lower(title) LIKE '%support%' OR lower(title) LIKE '%résistance%' OR lower(title) LIKE '%resistance%' THEN 'supportResistance'
  WHEN lower(title) LIKE '%pullback%' OR lower(title) LIKE '%extension%' THEN 'pullbackExtension'
  WHEN lower(title) LIKE '%tendance%' AND (lower(title) LIKE '%baissière%' OR lower(title) LIKE '%baissiere%' OR lower(title) LIKE '%downtrend%') THEN 'bearishTrend'
  WHEN lower(title) LIKE '%tendance%' THEN 'bullishTrend'
  WHEN lower(title) LIKE '%range%' THEN 'rangeMarket'
  WHEN lower(title) LIKE '%acheter%' OR lower(title) LIKE '%vendre%' OR lower(title) LIKE '%buy%' OR lower(title) LIKE '%sell%' THEN 'buySell'
  WHEN lower(title) LIKE '%marché%' OR lower(title) LIKE '%acteur%' OR lower(title) LIKE '%participant%' THEN 'marketParticipants'
  WHEN lower(title) LIKE '%émotion%' OR lower(title) LIKE '%emotion%' OR lower(title) LIKE '%discipline%' THEN 'emotionalDiscipline'
  -- Fallback by type
  WHEN type = 'bos_choch' THEN 'bos'
  WHEN type = 'trend' THEN 'bullishTrend'
  WHEN type = 'support_resistance' THEN 'supportResistance'
  WHEN type = 'candlestick' THEN 'candlestickBasics'
  WHEN type = 'trade_decision' THEN 'bullishTrend'
  ELSE 'generic'
END
WHERE visual_key IS NULL OR visual_key = '';
