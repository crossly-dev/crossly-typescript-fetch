import { CreateVaultMarketPriceWidgetPreviewResponseView, CreateVaultMarketPriceWidgetPreviewResponseViewFromJSON, CreateVaultMarketPriceWidgetPreviewResponseViewToJSON } from './CreateVaultMarketPriceWidgetPreviewResponseView.ts';
import { ListVaultMarketPriceWidgetsItemFrame, ListVaultMarketPriceWidgetsItemFrameFromJSON, ListVaultMarketPriceWidgetsItemFrameToJSON } from './ListVaultMarketPriceWidgetsItemFrame.ts';
export interface CreateVaultMarketPriceWidgetPreviewResponse {
	view: CreateVaultMarketPriceWidgetPreviewResponseView;
	html: string;
	frame: ListVaultMarketPriceWidgetsItemFrame;
}
export function CreateVaultMarketPriceWidgetPreviewResponseFromJSON(json: any): CreateVaultMarketPriceWidgetPreviewResponse {
	return CreateVaultMarketPriceWidgetPreviewResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPriceWidgetPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPriceWidgetPreviewResponse {
	if (json == null) return json;
	return {
		'view': CreateVaultMarketPriceWidgetPreviewResponseViewFromJSON(json['view']),
		'html': json['html'],
		'frame': ListVaultMarketPriceWidgetsItemFrameFromJSON(json['frame']),
	};
}
export function CreateVaultMarketPriceWidgetPreviewResponseToJSON(value?: CreateVaultMarketPriceWidgetPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'view': CreateVaultMarketPriceWidgetPreviewResponseViewToJSON(value.view),
		'html': value.html,
		'frame': ListVaultMarketPriceWidgetsItemFrameToJSON(value.frame),
	};
}
