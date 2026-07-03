import React from 'react';
import { useConfirmState } from '../hooks/useConfirm';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertTriangle, HelpCircle } from 'lucide-react';

export const ConfirmationDialog: React.FC = () => {
  const { isOpen, options, onConfirm, onCancel } = useConfirmState();

  if (!options) return null;

  const { title, message, confirmLabel = 'Ya, Lanjutkan', cancelLabel = 'Batal', isDanger = false } = options;

  const footer = (
    <>
      <Button variant="secondary" onClick={onCancel}>
        {cancelLabel}
      </Button>
      <Button variant={isDanger ? 'danger' : 'primary'} onClick={onConfirm}>
        {confirmLabel}
      </Button>
    </>
  );

  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title} footer={footer} size="sm" closeOnOverlayClick={false}>
      <div className="flex items-start gap-4">
        {isDanger ? (
          <div className="p-2.5 bg-red-50 text-enterprise-danger rounded-full border border-red-100 flex-shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
        ) : (
          <div className="p-2.5 bg-blue-50 text-brand-classic rounded-full border border-blue-100 flex-shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
        )}
        <p className="text-sm text-enterprise-neutralSecondary leading-relaxed pt-1.5">
          {message}
        </p>
      </div>
    </Modal>
  );
};
