import React from 'react'
import { Check } from 'lucide-react'
import clsx from 'clsx'
import { WORKFLOW_STAGES } from '../../utils/constants'

export default function WorkflowBar({ currentStage }) {
  const currentIdx = WORKFLOW_STAGES.findIndex((s) => s.key === currentStage)

  return (
    <div className="flex items-center gap-0">
      {WORKFLOW_STAGES.map((stage, i) => {
        const isCompleted = i < currentIdx
        const isActive = i === currentIdx
        const isPending = i > currentIdx

        return (
          <React.Fragment key={stage.key}>
            <div className="flex flex-col items-center">
              {/* Circle */}
              <div
                className={clsx(
                  'w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all',
                  isCompleted && 'bg-green border-green text-white',
                  isActive && 'bg-blue border-blue text-white',
                  isPending && 'bg-surface border-border text-tx3'
                )}
              >
                {isCompleted ? (
                  <Check size={14} strokeWidth={3} />
                ) : (
                  <span className="text-xs font-bold">{i + 1}</span>
                )}
              </div>

              {/* Label */}
              <span
                className={clsx(
                  'text-xs mt-1.5 font-medium whitespace-nowrap',
                  isCompleted && 'text-gtx',
                  isActive && 'text-blue',
                  isPending && 'text-tx3'
                )}
              >
                {stage.label}
              </span>
            </div>

            {/* Connector */}
            {i < WORKFLOW_STAGES.length - 1 && (
              <div
                className={clsx(
                  'flex-1 h-0.5 mx-1 mb-4 transition-colors',
                  i < currentIdx ? 'bg-green' : 'bg-border'
                )}
              />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}
