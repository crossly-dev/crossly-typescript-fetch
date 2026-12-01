import { exists, mapValues } from '../../runtime.ts';
export interface GetProductFeedReportResponseSample {
  id: string;
  title: string;
  description: string;
  link: string;
  imageLink?: string | null;
  additionalImageLinks: Array<string>;
  /**
   * "12.50 USD" (or the feed's currency).
   */
  price?: string | null;
  salePrice?: string | null;
  /**
   * ISO 8601 interval "start/end" when a sale runs.
   */
  salePriceEffectiveDate?: string | null;
  availability: GetProductFeedReportResponseSampleAvailabilityEnum;
  quantity: number;
  condition: GetProductFeedReportResponseSampleConditionEnum;
  brand?: string | null;
  gtin?: string | null;
  mpn?: string | null;
  /**
   * Google's taxonomy id when our category maps to one.
   */
  googleProductCategory?: string | null;
  /**
   * Our own category path, "Main > Sub > Leaf".
   */
  productType?: string | null;
  itemGroupId?: string | null;
  sku?: string | null;
  color?: string | null;
  size?: string | null;
  material?: string | null;
  gender?: GetProductFeedReportResponseSampleGenderEnum;
  /**
   * "1.5 lb".
   */
  shippingWeight?: string | null;
  identifierExists: boolean;
  /**
   * custom_label_0..4 (mapping or per-item override).
   */
  customLabels: Array<string>;
  /**
   * Per-item shipping rates, already in the feed's currency ("4.95 USD").
   */
  shipping: Array<{ [key: string]: any; }>;
  /**
   * The listing's tags and dates, for generic feeds.
   */
  tags: Array<string>;
  publishedAt?: string | null;
  updatedAt?: string | null;
  /**
   * Values a field mapping produced for columns that have no typed field (generic feeds).
   */
  extra: { [key: string]: any; };
  issues: Array<{ [key: string]: any; }>;
}

export enum GetProductFeedReportResponseSampleAvailabilityEnum {
  InStock = 'in_stock',
  OutOfStock = 'out_of_stock'
}/**
*/
export enum GetProductFeedReportResponseSampleConditionEnum {
  New = 'new',
  Refurbished = 'refurbished',
  Used = 'used'
}/**
*/
export enum GetProductFeedReportResponseSampleGenderEnum {
  Male = 'male',
  Female = 'female',
  Unisex = 'unisex'
}

export function GetProductFeedReportResponseSampleFromJSON(json: any): GetProductFeedReportResponseSample {
  return GetProductFeedReportResponseSampleFromJSONTyped(json, false);
}

export function GetProductFeedReportResponseSampleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedReportResponseSample {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'description': json['description'],
    'link': json['link'],
    'imageLink': !exists(json, 'imageLink') ? undefined : json['imageLink'],
    'additionalImageLinks': json['additionalImageLinks'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'salePrice': !exists(json, 'salePrice') ? undefined : json['salePrice'],
    'salePriceEffectiveDate': !exists(json, 'salePriceEffectiveDate') ? undefined : json['salePriceEffectiveDate'],
    'availability': json['availability'],
    'quantity': json['quantity'],
    'condition': json['condition'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'gtin': !exists(json, 'gtin') ? undefined : json['gtin'],
    'mpn': !exists(json, 'mpn') ? undefined : json['mpn'],
    'googleProductCategory': !exists(json, 'googleProductCategory') ? undefined : json['googleProductCategory'],
    'productType': !exists(json, 'productType') ? undefined : json['productType'],
    'itemGroupId': !exists(json, 'itemGroupId') ? undefined : json['itemGroupId'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'material': !exists(json, 'material') ? undefined : json['material'],
    'gender': !exists(json, 'gender') ? undefined : json['gender'],
    'shippingWeight': !exists(json, 'shippingWeight') ? undefined : json['shippingWeight'],
    'identifierExists': json['identifierExists'],
    'customLabels': json['customLabels'],
    'shipping': json['shipping'],
    'tags': json['tags'],
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
    'extra': json['extra'],
    'issues': json['issues'],
  };
}

export function GetProductFeedReportResponseSampleToJSON(value?: GetProductFeedReportResponseSample | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'description': value.description,
    'link': value.link,
    'imageLink': value.imageLink,
    'additionalImageLinks': value.additionalImageLinks,
    'price': value.price,
    'salePrice': value.salePrice,
    'salePriceEffectiveDate': value.salePriceEffectiveDate,
    'availability': value.availability,
    'quantity': value.quantity,
    'condition': value.condition,
    'brand': value.brand,
    'gtin': value.gtin,
    'mpn': value.mpn,
    'googleProductCategory': value.googleProductCategory,
    'productType': value.productType,
    'itemGroupId': value.itemGroupId,
    'sku': value.sku,
    'color': value.color,
    'size': value.size,
    'material': value.material,
    'gender': value.gender,
    'shippingWeight': value.shippingWeight,
    'identifierExists': value.identifierExists,
    'customLabels': value.customLabels,
    'shipping': value.shipping,
    'tags': value.tags,
    'publishedAt': value.publishedAt,
    'updatedAt': value.updatedAt,
    'extra': value.extra,
    'issues': value.issues,
  };
}

