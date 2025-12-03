import { useMemo, useState } from 'react'
import type { ModelSpec } from 'gpt-tokenizer/modelTypes'

import { analysePrompt } from '../../hooks/useTokenAnalysis'
import { formatNumber } from '../../lib/utils'
import { TokenInput } from '../tokenizer/TokenInput'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card'
import type { TokenizerModule } from '../../hooks/useTokenizer'

interface TokenizationPrimerProps {
  modelName: string
  tokenizer: TokenizerModule | null
  tokenizerReady: boolean
  isLoading: boolean
  modelSpec: ModelSpec | undefined
}

const INITIAL_SAMPLE =
  'Tokenization turns text into small pieces called tokens. Models read those tokens to understand and predict what comes next.'

export function TokenizationPrimer({
  modelName,
  tokenizer,
  tokenizerReady,
  isLoading,
  modelSpec,
}: TokenizationPrimerProps) {
  const [sampleText, setSampleText] = useState(INITIAL_SAMPLE)

  const tokenDetails = useMemo(() => {
    if (!tokenizer || !tokenizerReady) {
      return { segments: [], tokenCount: 0, error: null as string | null }
    }

    try {
      const { tokens, segments } = analysePrompt(tokenizer, sampleText)
      return {
        segments,
        tokenCount: tokens.length,
        error: null as string | null,
      }
    } catch (analysisError) {
      console.error('Primer tokenization failed', analysisError)
      return {
        segments: [],
        tokenCount: 0,
        error:
          'We could not tokenize this text. Try editing it or switch models.',
      }
    }
  }, [sampleText, tokenizer, tokenizerReady])

  const contextWindowDisplay = modelSpec?.context_window
    ? `${formatNumber(modelSpec.context_window, 0)} tokens`
    : null

  return (
    <Card>
      <CardHeader className="gap-3">
        <CardTitle>什么是分词？</CardTitle>
        <CardDescription>
          大型语言模型并不直接识别单词——它们读取的是标记。
          尝试用当前活跃模型进行简短实验，看看这些片段是如何对应排列的。
        </CardDescription>
      </CardHeader>
      <CardContent className="gap-6">
        <div className="space-y-3 text-md leading-relaxed text-slate-600 dark:text-slate-200">
          <p>
            分词将文本拆分成称为{' '}
            <strong>标记</strong> 的小片段。一个标记可能是一个完整的单词、单词的一部分，甚至是一个标点符号。具体的拆分方式取决于你的模型所使用的分词器。
          </p>
          <p>
            语言模型按顺序处理标记。它们根据已读取的内容，逐段预测下一个标记。
            {contextWindowDisplay ? (
              <span>
                {' '}
                {modelName} 模型在短期记忆中能保留约 {' '}
                <strong>{contextWindowDisplay}</strong> 个标记，超过此数量后就需要丢弃或总结之前的标记。
              </span>
            ) : null}
          </p>
          <ul className="space-y-2 rounded-2xl border border-slate-200/70 bg-white/95 p-4 text-slate-600 shadow-sm dark:border-slate-800/60 dark:bg-slate-900/70 dark:text-slate-200">
            <li>
              <strong>1. 从文本开始。</strong> 输入任意内容：问题、代码或指令皆可。
            </li>
            <li>
              <strong>2. 将其拆分为标记。</strong> 个标记会获得一个ID，您可以通过演示区域上方的开关显示这些ID。
            </li>
            <li>
              <strong>3. 统计标记数量。</strong> 计费和上下文限制均以标记数为基准，因此标记越少意味着提示成本更低、响应更快。
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200/70 bg-white/95 p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-900/70">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            试一试： {modelName}
          </p>
          <p className="mt-1 text-md text-slate-600 dark:text-slate-200">
            编辑下方文本，观察分词器如何对其进行切分。高亮显示的片段对应模型接收到的标记。
          </p>
          <div className="mt-4">
            <TokenInput
              value={sampleText}
              onChange={setSampleText}
              segments={tokenDetails.segments}
              showTokenIds={true}
              disabled={!tokenizerReady}
              isLoading={isLoading}
              ariaLabel="Tokenization primer input"
              minHeight={200}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Token count:{' '}
              <strong className="text-slate-700 dark:text-slate-200">
                {tokenDetails.tokenCount}
              </strong>
            </span>
            <span>
              {tokenizerReady
                ? 'Live tokenizer view'
                : `Loading tokenizer for ${modelName}…`}
            </span>
          </div>
          {tokenDetails.error && (
            <p className="mt-2 rounded-xl bg-rose-100/80 px-3 py-2 text-xs text-rose-700 dark:bg-rose-500/20 dark:text-rose-100">
              {tokenDetails.error}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
