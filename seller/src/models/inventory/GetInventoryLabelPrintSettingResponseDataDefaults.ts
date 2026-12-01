import { GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItem, GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItemFromJSON, GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItemToJSON } from './GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItem.ts';
export interface GetInventoryLabelPrintSettingResponseDataDefaults {
	template: GetInventoryLabelPrintSettingResponseDataDefaultsTemplateEnum;
	fields: Array<GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItem>;
}
export enum GetInventoryLabelPrintSettingResponseDataDefaultsTemplateEnum {
	SkuQr2x1 = 'sku_qr_2x1',
	SkuBarcode2x1 = 'sku_barcode_2x1',
	Bin4x6 = 'bin_4x6',
	Avery5160 = 'avery_5160'
}
export function GetInventoryLabelPrintSettingResponseDataDefaultsFromJSON(json: any): GetInventoryLabelPrintSettingResponseDataDefaults {
	return GetInventoryLabelPrintSettingResponseDataDefaultsFromJSONTyped(json, false);
}
export function GetInventoryLabelPrintSettingResponseDataDefaultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelPrintSettingResponseDataDefaults {
	if (json == null) return json;
	return {
		'template': json['template'],
		'fields': ((json['fields'] as Array<any>).map(GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItemFromJSON)),
	};
}
export function GetInventoryLabelPrintSettingResponseDataDefaultsToJSON(value?: GetInventoryLabelPrintSettingResponseDataDefaults | null): any {
	if (value == null) return value;
	return {
		'template': value.template,
		'fields': ((value.fields as Array<any>).map(GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItemToJSON)),
	};
}
