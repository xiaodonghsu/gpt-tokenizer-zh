import type { ChatMessageWithId } from './types'

export const DEFAULT_MODEL = 'gpt-5'

export const DEFAULT_PROMPT = `为体系化推进人工智能建设应用，国家电网公司坚持需求导向和系统观念，围绕新型能源体系和新型电力系统建设，前瞻谋划、规划先行，统筹开展“人工智能+”顶层设计，形成以光明电力大模型为核心的“6541”总体规划布局。
（顶层设计）立足电网，面向行业，全面覆盖规划建设、电网运行、设备管理、作业管控、客户服务、经营管理等6大领域方向，着力提升感知智能、认知智能、决策智能、具身智能、科学智能（AI for Science）等5大技术能力，夯实模型、平台、样本、算力4个核心要素，建立1套支撑保障体系，为公司人工智能发展提供指导。
`

export const DEFAULT_CHAT: ChatMessageWithId[] = [
  {
    id: 'msg-1',
    role: 'system',
    content: '你是盐城电力公司的专业服务机器人小艾，今天是2025年11月8日，你的位置在江苏省盐城市。',
  },
  {
    id: 'msg-2',
    role: 'user',
    content: '请用两个简洁的要点说明如何估算 GPT-5 的标记成本：',
  },
]
