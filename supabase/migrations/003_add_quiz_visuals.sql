-- ============================================================
-- Migration 003: Add visual columns to quiz_questions + backfill
-- ============================================================

ALTER TABLE public.quiz_questions
ADD COLUMN IF NOT EXISTS visual_key text,
ADD COLUMN IF NOT EXISTS visual_title text,
ADD COLUMN IF NOT EXISTS visual_caption text;

-- Backfill existing questions based on question text
UPDATE public.quiz_questions
SET
  visual_key = CASE
    WHEN lower(question) LIKE '%bougie%' OR lower(question) LIKE '%candlestick%' OR lower(question) LIKE '%corps%' OR lower(question) LIKE '%mèche%' THEN 'candlestickBasics'
    WHEN lower(question) LIKE '%tendance%' AND (lower(question) LIKE '%baissière%' OR lower(question) LIKE '%baissiere%' OR lower(question) LIKE '%downtrend%') THEN 'bearishTrend'
    WHEN lower(question) LIKE '%tendance%' THEN 'bullishTrend'
    WHEN lower(question) LIKE '%range%' THEN 'rangeMarket'
    WHEN lower(question) LIKE '%support%' OR lower(question) LIKE '%résistance%' OR lower(question) LIKE '%resistance%' THEN 'supportResistance'
    WHEN lower(question) LIKE '%bos%' OR lower(question) LIKE '%break of structure%' THEN 'bos'
    WHEN lower(question) LIKE '%choch%' OR lower(question) LIKE '%change of character%' THEN 'choch'
    WHEN lower(question) LIKE '%pullback%' OR lower(question) LIKE '%extension%' THEN 'pullbackExtension'
    WHEN lower(question) LIKE '%cassure%' OR lower(question) LIKE '%fakeout%' OR lower(question) LIKE '%fake breakout%' THEN 'fakeBreakout'
    WHEN lower(question) LIKE '%order block%' THEN 'orderBlock'
    WHEN lower(question) LIKE '%liquidité%' OR lower(question) LIKE '%liquidite%' OR lower(question) LIKE '%liquidity%' THEN 'liquiditySweep'
    WHEN lower(question) LIKE '%risque%' OR lower(question) LIKE '%risk%' OR lower(question) LIKE '%stop loss%' OR lower(question) LIKE '%take profit%' OR lower(question) LIKE '%ratio%' THEN 'riskReward'
    ELSE 'generic'
  END,
  visual_title = CASE
    WHEN lower(question) LIKE '%bougie%' THEN 'Anatomie d''une bougie japonaise'
    WHEN lower(question) LIKE '%tendance%' THEN 'Tendance du marché'
    WHEN lower(question) LIKE '%range%' THEN 'Marché en range'
    WHEN lower(question) LIKE '%support%' OR lower(question) LIKE '%résistance%' THEN 'Zones de support et résistance'
    WHEN lower(question) LIKE '%bos%' THEN 'Break of Structure (BOS)'
    WHEN lower(question) LIKE '%choch%' THEN 'Change of Character (CHoCH)'
    WHEN lower(question) LIKE '%pullback%' THEN 'Pullback et extension'
    WHEN lower(question) LIKE '%cassure%' THEN 'Fausse cassure'
    WHEN lower(question) LIKE '%order block%' THEN 'Order Block'
    WHEN lower(question) LIKE '%liquidité%' THEN 'Liquidité'
    WHEN lower(question) LIKE '%risque%' OR lower(question) LIKE '%risk%' THEN 'Gestion du risque'
    ELSE 'Graphique pédagogique'
  END,
  visual_caption = CASE
    WHEN lower(question) LIKE '%bougie%' THEN 'Une bougie montre l''ouverture, la clôture, le plus haut et le plus bas sur une période.'
    WHEN lower(question) LIKE '%tendance%' THEN 'Les sommets et creux révèlent la direction du marché.'
    WHEN lower(question) LIKE '%range%' THEN 'Le prix oscille entre un support et une résistance sans direction claire.'
    WHEN lower(question) LIKE '%support%' OR lower(question) LIKE '%résistance%' THEN 'Les zones clés sont là où le prix rebondit ou bute.'
    WHEN lower(question) LIKE '%bos%' THEN 'Le BOS confirme la continuation d''une tendance.'
    WHEN lower(question) LIKE '%choch%' THEN 'Le CHoCH signale un possible changement de tendance.'
    WHEN lower(question) LIKE '%pullback%' THEN 'Le pullback est une correction temporaire dans la tendance.'
    WHEN lower(question) LIKE '%cassure%' THEN 'Attention aux faux breakouts qui piègent les traders.'
    WHEN lower(question) LIKE '%order block%' THEN 'L''order block est une zone d''intérêt institutionnel.'
    WHEN lower(question) LIKE '%liquidité%' THEN 'La liquidité représente les ordres en attente sur le marché.'
    WHEN lower(question) LIKE '%risque%' OR lower(question) LIKE '%risk%' THEN 'Protège ton capital avant de viser le profit.'
    ELSE 'Analyse la structure du prix pour prendre de meilleures décisions.'
  END
WHERE visual_key IS NULL OR visual_key = '';
