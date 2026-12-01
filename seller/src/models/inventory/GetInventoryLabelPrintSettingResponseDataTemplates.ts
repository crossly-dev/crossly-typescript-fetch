import { exists, mapValues } from '../../runtime.ts';
export interface GetInventoryLabelPrintSettingResponseDataTemplates {
  id: GetInventoryLabelPrintSettingResponseDataTemplatesIdEnum;
  label: string;
  hint: string;
  /**
   * The page, in PDF points (72 per inch).
   */
  pageWPt: number;
  pageHPt: number;
  /**
   * One label on the page.
   */
  cellWPt: number;
  cellHPt: number;
  cols: number;
  rows: number;
  /**
   * A sheet's first cell: from the page's left and top edges.
   */
  marginLeftPt: number;
  marginTopPt: number;
  /**
   * Between cells.
   */
  gapXPt: number;
  gapYPt: number;
  /**
   * What the print station is asked to load; null = no agent prints this size yet, the PDF only.
   */
  media?: GetInventoryLabelPrintSettingResponseDataTemplatesMediaEnum;
  /**
   * What goes on the label.
   */
  layout: GetInventoryLabelPrintSettingResponseDataTemplatesLayoutEnum;
}

export enum GetInventoryLabelPrintSettingResponseDataTemplatesIdEnum {
  SkuQr2x1 = 'sku_qr_2x1',
  SkuBarcode2x1 = 'sku_barcode_2x1',
  Bin4x6 = 'bin_4x6',
  Avery5160 = 'avery_5160'
}/**
*/
export enum GetInventoryLabelPrintSettingResponseDataTemplatesMediaEnum {
  _4x6 = '4x6',
  Letter = 'letter',
  A4 = 'a4',
  _2x2 = '2x2',
  _1x1 = '1x1',
  _2x35 = '2x3.5'
}/**
*/
export enum GetInventoryLabelPrintSettingResponseDataTemplatesLayoutEnum {
  Bin = 'bin',
  Barcode = 'barcode',
  Qr = 'qr'
}

export function GetInventoryLabelPrintSettingResponseDataTemplatesFromJSON(json: any): GetInventoryLabelPrintSettingResponseDataTemplates {
  return GetInventoryLabelPrintSettingResponseDataTemplatesFromJSONTyped(json, false);
}

export function GetInventoryLabelPrintSettingResponseDataTemplatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelPrintSettingResponseDataTemplates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'hint': json['hint'],
    'pageWPt': json['pageWPt'],
    'pageHPt': json['pageHPt'],
    'cellWPt': json['cellWPt'],
    'cellHPt': json['cellHPt'],
    'cols': json['cols'],
    'rows': json['rows'],
    'marginLeftPt': json['marginLeftPt'],
    'marginTopPt': json['marginTopPt'],
    'gapXPt': json['gapXPt'],
    'gapYPt': json['gapYPt'],
    'media': !exists(json, 'media') ? undefined : json['media'],
    'layout': json['layout'],
  };
}

export function GetInventoryLabelPrintSettingResponseDataTemplatesToJSON(value?: GetInventoryLabelPrintSettingResponseDataTemplates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'hint': value.hint,
    'pageWPt': value.pageWPt,
    'pageHPt': value.pageHPt,
    'cellWPt': value.cellWPt,
    'cellHPt': value.cellHPt,
    'cols': value.cols,
    'rows': value.rows,
    'marginLeftPt': value.marginLeftPt,
    'marginTopPt': value.marginTopPt,
    'gapXPt': value.gapXPt,
    'gapYPt': value.gapYPt,
    'media': value.media,
    'layout': value.layout,
  };
}

