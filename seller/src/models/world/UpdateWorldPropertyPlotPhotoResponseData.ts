import { GetWorldPropertyRentalResponseDataPhoto, GetWorldPropertyRentalResponseDataPhotoFromJSON, GetWorldPropertyRentalResponseDataPhotoToJSON } from './GetWorldPropertyRentalResponseDataPhoto.ts';
export interface UpdateWorldPropertyPlotPhotoResponseData {
	photo: GetWorldPropertyRentalResponseDataPhoto;
}
export function UpdateWorldPropertyPlotPhotoResponseDataFromJSON(json: any): UpdateWorldPropertyPlotPhotoResponseData {
	return UpdateWorldPropertyPlotPhotoResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldPropertyPlotPhotoResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPropertyPlotPhotoResponseData {
	if (json == null) return json;
	return {
		'photo': GetWorldPropertyRentalResponseDataPhotoFromJSON(json['photo']),
	};
}
export function UpdateWorldPropertyPlotPhotoResponseDataToJSON(value?: UpdateWorldPropertyPlotPhotoResponseData | null): any {
	if (value == null) return value;
	return {
		'photo': GetWorldPropertyRentalResponseDataPhotoToJSON(value.photo),
	};
}
