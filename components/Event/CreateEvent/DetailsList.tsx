"use client";

import React from "react";

export type DetailsFieldConfig<TData extends Record<string, any>> = {
  key: string;
  label: string;
  formatter?: (value: any, data: TData) => React.ReactNode;
  visible?: (data: TData) => boolean;
};

interface DetailsListProps<TData extends Record<string, any>> {
  data: TData;
  fields: DetailsFieldConfig<TData>[];
  containerClassName?: string;
  rowClassName?: string;
  labelClassName?: string;
  valueClassName?: string;
}

export default function DetailsList<TData extends Record<string, any>>({
  data,
  fields,
  containerClassName,
  rowClassName,
  labelClassName,
  valueClassName,
}: DetailsListProps<TData>) {
  return (
    <div className={containerClassName ?? "flex flex-col"}>
      {fields
        .filter((field) => (field.visible ? field.visible(data) : true))
        .map((field, index) => {
          const isLast = index === fields.length - 1;
          const defaultRowClass = isLast
            ? "grid grid-cols-[100px_1fr] md:grid-cols-[250px_1fr] items-center py-4"
            : "grid grid-cols-[100px_1fr] md:grid-cols-[250px_1fr] items-center py-4 border-b border-border-Secondary";
          const rowCls = rowClassName ?? defaultRowClass;
          const labelCls =
            labelClassName ??
            "text-xs font-normal text-gray-900 text-right lg:text-sm";
          const valueCls =
            valueClassName ??
            "text-xs font-semibold text-gray-700 text-right lg:text-sm";

          const rawValue = (data as any)[field.key];
          const renderedValue = field.formatter
            ? field.formatter(rawValue, data)
            : rawValue;

          return (
            <div key={field.key} className={rowCls}>
              <span className={labelCls}>{field.label}</span>
              <span className={valueCls}>{renderedValue}</span>
            </div>
          );
        })}
    </div>
  );
}
