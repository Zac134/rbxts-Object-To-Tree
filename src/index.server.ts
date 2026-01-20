/// <reference types="@rbxts/types/plugin"/>

// TODO: Make it automatically add to `default.project.json` files
// TODO: Make it customizable what name the single-file Rojoesque generator should go to


import { PLUGIN_NAME, OPTIONS, ICON_ID, DEFAULT_SETTING, IO_SERVE_URL, PLUGIN_DESCRIPTION } from "config";
import Radio from "radio";
import { generateOptions, writeToIoServe, patchToIoServe, GenerateResult } from "generateTree";
import Feedback from "feedback";
import { createPluginUI, createOptionUI } from "ui";

const HttpService = game.GetService("HttpService");
const Selection = game.GetService("Selection");

task.delay(1, () => {
	const widgetSize = new Vector2(300, 450);
	const DockWidget = plugin.CreateDockWidgetPluginGuiAsync(
		PLUGIN_NAME,
		new DockWidgetPluginGuiInfo(
			Enum.InitialDockState.Right,
			false,
			false,
			widgetSize.X,
			widgetSize.Y,
			widgetSize.X,
			widgetSize.Y,
		),
	);
	DockWidget.Name = "rbxts-object-to-tree";
	task.defer(() => (DockWidget.Enabled = false));

	// Create UI from separate module
	const ui = createPluginUI(DockWidget);

	// Store current output for copy
	let currentOutput = "";

	const options = new Map<OPTIONS, Radio>();

	function makeOption(option: OPTIONS, order: number) {
		const optionUI = createOptionUI(option, order, ui.gridContainer);

		const checkbox = new Radio({
			anchorPoint: new Vector2(0, 0.5),
			position: new UDim2(0, 16, 0.5, 0),
			size: 24,
			parent: optionUI.button,
			borderRadius: 16,
			isChecked: false,

			onChecked: (isChecked) => {
				if (isChecked) {
					plugin.SetSetting(DEFAULT_SETTING, option);

					for (const [opt, check] of options) {
						if (opt !== option && check.getChecked()) {
							check.setChecked(false);
						}
					}
				}
			},
		});

		optionUI.button.MouseButton1Click.Connect(() => {
			if (!checkbox.getChecked()) checkbox.setChecked(true);
		});
		options.set(option, checkbox);
	}

	OPTIONS.forEach(makeOption);
	options.get(DEFAULT_SETTING)!.setChecked(true);

	function getSelectedOption() {
		for (const [option, check] of options) {
			if (check.getChecked()) return option;
		}
		return DEFAULT_SETTING;
	}

	function toggleSettings() {
		DockWidget.Enabled = !DockWidget.Enabled;
	}

	/** tests to see if io-serve is available */
	function isIoServeAvailable() {
		const [success, result] = pcall(() => HttpService.RequestAsync({ Url: IO_SERVE_URL, Method: "HEAD" }));
		return success && result.StatusCode === 200;
	}

	let generating = false;

	/** Send result to io-serve based on isPatch flag */
	function sendToIoServe(result: GenerateResult) {
		if (result.isPatch && result.patchHeader !== undefined) {
			patchToIoServe(result.fileName, result.content, result.patchHeader);
		} else {
			writeToIoServe(result.fileName, result.content);
		}
	}

	ui.generateButton.MouseButton1Click.Connect(() => {
		if (!generating) {
			generating = true;
			const selection = Selection.Get();
			const selectionSize = selection.size();

			if (0 < selectionSize) {
				const useIoServe = isIoServeAvailable();
				const allResults: Array<string> = [];
				let ioServeCount = 0;

				for (const selected of selection) {
					try {
						const result = generateOptions.get(getSelectedOption())!(selected);
						if (result) {
							// Add to output display
							allResults.push(result.content);

							// Send to io-serve if available
							if (useIoServe) {
								sendToIoServe(result);
								ioServeCount++;
							}
						}
					} catch (e) {
						new Feedback(tostring(e));
						break;
					}
				}

				// Display in text box
				currentOutput = allResults.join("\n\n");
				ui.outputText.Text = currentOutput;

				// Show feedback
				if (useIoServe && ioServeCount > 0) {
					new Feedback(
						ioServeCount === 1
							? `Sent to io-serve! Output shown below.`
							: `Sent ${ioServeCount} files to io-serve! Output shown below.`,
					);
				} else if (allResults.size() > 0) {
					new Feedback(`Generated! Output shown below. Click COPY to copy.`);
				}
			} else {
				new Feedback(`Please select something to generate.`);
			}
			generating = false;
		}
	});

	plugin
		.CreateToolbar(PLUGIN_NAME)
		.CreateButton(PLUGIN_NAME, PLUGIN_DESCRIPTION, `rbxassetid://${ICON_ID}`)
		.Click.Connect(toggleSettings);
});
