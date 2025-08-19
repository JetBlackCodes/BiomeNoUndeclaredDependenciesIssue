import React, { forwardRef, type PropsWithChildren } from 'react';

export type AccordionProps = PropsWithChildren<{
  /**
   *  Заголовок
   */
  summary: React.ReactElement | string;
  /**
   *  Элемент, отображаемый перед заголовком
   */
  startAdorment?: React.ReactNode;
  /**
   *  Управляет состоянием аккордеона
   */
  isExpanded?: boolean;

  /**
   *  Обработчик, вызываемый при клике по хедеру
   */
  onChange?: (
    isExpanded: boolean,
    event: React.MouseEvent<HTMLElement, MouseEvent>,
  ) => void;
}>;

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(() => {
  return <div>test</div>;
});
