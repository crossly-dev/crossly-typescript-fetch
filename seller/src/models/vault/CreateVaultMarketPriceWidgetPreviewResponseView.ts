import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPriceWidgetPreviewResponseView {
  id?: string | null;
  kind: CreateVaultMarketPriceWidgetPreviewResponseViewKindEnum;
  /**
   * The market's or index's name.
   */
  title: string;
  /**
   * The variant and grade (a market), or the index kind.
   */
  subtitle?: string | null;
  imageUrl?: string | null;
  /**
   * The mark in cents (a market) or the level (an index); null when too thin to show.
   */
  value?: number | null;
  /**
   * "$1,234.00", "1,042.17", or "No market yet" / "Insufficient data".
   */
  valueText: string;
  /**
   * The move over the range, from the first to the last point; null with fewer than two.
   */
  changeBps?: number | null;
  changeText?: string | null;
  /**
   * Daily values for the sparkline (cents or level), oldest first.
   */
  points: Array<number>;
  quality: CreateVaultMarketPriceWidgetPreviewResponseViewQualityEnum;
  n: number;
  /**
   * "12 trades (30 d)" or "18 markets".
   */
  nText: string;
  asOf?: string | null;
  insufficient: boolean;
  /**
   * Absolute; through the creator's affiliate link when they have an eligible code.
   */
  href: string;
  source: string;
  /**
   * Shown whenever the link carries a creator's code.
   */
  disclosure?: string | null;
  range: CreateVaultMarketPriceWidgetPreviewResponseViewRangeEnum;
  layout: CreateVaultMarketPriceWidgetPreviewResponseViewLayoutEnum;
  theme: CreateVaultMarketPriceWidgetPreviewResponseViewThemeEnum;
}

export enum CreateVaultMarketPriceWidgetPreviewResponseViewKindEnum {
  Index = 'index',
  Mark = 'mark'
}/**
*/
export enum CreateVaultMarketPriceWidgetPreviewResponseViewQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}/**
*/
export enum CreateVaultMarketPriceWidgetPreviewResponseViewRangeEnum {
  _1y = '1y',
  _1m = '1m',
  _3m = '3m',
  _6m = '6m',
  _5y = '5y'
}/**
*/
export enum CreateVaultMarketPriceWidgetPreviewResponseViewLayoutEnum {
  Chart = 'chart',
  Compact = 'compact'
}/**
*/
export enum CreateVaultMarketPriceWidgetPreviewResponseViewThemeEnum {
  Auto = 'auto',
  Light = 'light',
  Dark = 'dark'
}

export function CreateVaultMarketPriceWidgetPreviewResponseViewFromJSON(json: any): CreateVaultMarketPriceWidgetPreviewResponseView {
  return CreateVaultMarketPriceWidgetPreviewResponseViewFromJSONTyped(json, false);
}

export function CreateVaultMarketPriceWidgetPreviewResponseViewFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPriceWidgetPreviewResponseView {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'kind': json['kind'],
    'title': json['title'],
    'subtitle': !exists(json, 'subtitle') ? undefined : json['subtitle'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'valueText': json['valueText'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
    'changeText': !exists(json, 'changeText') ? undefined : json['changeText'],
    'points': json['points'],
    'quality': json['quality'],
    'n': json['n'],
    'nText': json['nText'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'insufficient': json['insufficient'],
    'href': json['href'],
    'source': json['source'],
    'disclosure': !exists(json, 'disclosure') ? undefined : json['disclosure'],
    'range': json['range'],
    'layout': json['layout'],
    'theme': json['theme'],
  };
}

export function CreateVaultMarketPriceWidgetPreviewResponseViewToJSON(value?: CreateVaultMarketPriceWidgetPreviewResponseView | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'title': value.title,
    'subtitle': value.subtitle,
    'imageUrl': value.imageUrl,
    'value': value.value,
    'valueText': value.valueText,
    'changeBps': value.changeBps,
    'changeText': value.changeText,
    'points': value.points,
    'quality': value.quality,
    'n': value.n,
    'nText': value.nText,
    'asOf': value.asOf,
    'insufficient': value.insufficient,
    'href': value.href,
    'source': value.source,
    'disclosure': value.disclosure,
    'range': value.range,
    'layout': value.layout,
    'theme': value.theme,
  };
}

