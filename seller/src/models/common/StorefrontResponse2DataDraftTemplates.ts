import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse2DataDraftTemplates {
  /**
   * /site/:slug/products/:id: what shows under the product.
   */
  product: { [key: string]: any; };
  /**
   * /site/:slug/products and /collections/*: the catalog.
   */
  catalog: { [key: string]: any; };
}

export function StorefrontResponse2DataDraftTemplatesFromJSON(json: any): StorefrontResponse2DataDraftTemplates {
  return StorefrontResponse2DataDraftTemplatesFromJSONTyped(json, false);
}

export function StorefrontResponse2DataDraftTemplatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse2DataDraftTemplates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'product': json['product'],
    'catalog': json['catalog'],
  };
}

export function StorefrontResponse2DataDraftTemplatesToJSON(value?: StorefrontResponse2DataDraftTemplates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'product': value.product,
    'catalog': value.catalog,
  };
}

