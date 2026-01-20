/// <reference types="@rbxts/types/plugin"/>

import { OPTIONS } from "config";

// ダークモード用の文字色
const TEXT_COLOR_PRIMARY = Color3.fromRGB(200, 200, 200); // メインテキスト
const TEXT_COLOR_SECONDARY = Color3.fromRGB(180, 180, 180); // サブテキスト（やや暗め）

export interface PluginUI {
	background: Frame;
	choices: Frame;
	gridContainer: Frame;
	generateButton: TextButton;
	outputText: TextBox;
	uiGridLayout: UIGridLayout;
	generatorFrame: Frame;
	outputFrame: Frame;
}

export function createPluginUI(parent: DockWidgetPluginGui): PluginUI {
	const Background = new Instance("Frame");
	Background.AnchorPoint = new Vector2(0.5, 0);
	Background.BackgroundColor3 = Color3.fromRGB(255, 255, 255);
	Background.BorderColor3 = Color3.fromRGB(221, 221, 221);
	Background.Name = "Background";
	Background.Position = new UDim2(0.5, 0, 0, 1);
	Background.Size = new UDim2(1, 0, 1, 0);
	Background.ZIndex = -1;
	Background.Transparency = 1;

	const BackImage = new Instance("ImageLabel");
	BackImage.AnchorPoint = new Vector2(0.5, 0.5);
	BackImage.BackgroundTransparency = 1;
	BackImage.Image = "rbxassetid://3561078226";
	BackImage.ImageTransparency = 0.65;
	BackImage.Name = "BackImage";
	BackImage.Position = new UDim2(0.5, 0, 0.2, 0);
	BackImage.Size = new UDim2(0, 135, 0, 135);
	BackImage.ZIndex = 0;
	BackImage.Parent = Background;

	const Indicator = new Instance("Frame");
	Indicator.BackgroundColor3 = Color3.fromRGB(4, 255, 0);
	Indicator.BorderSizePixel = 0;
	Indicator.Name = "Indicator";
	Indicator.Position = new UDim2(0, -1, 1, 2);
	Indicator.Size = new UDim2(1, 2, 0, 4);
	Indicator.Visible = false;

	const Choices = new Instance("Frame");
	Choices.BackgroundTransparency = 1;
	Choices.Name = "Choices";
	Choices.Position = new UDim2(0, 0, 0, 0);
	Choices.Size = new UDim2(1, 0, 1, 0);
	Choices.ZIndex = 10;

	const GridContainer = new Instance("Frame");
	GridContainer.BackgroundTransparency = 1;
	GridContainer.Name = "GridContainer";
	GridContainer.Size = new UDim2(1, 0, 0.8, 0);
	GridContainer.AnchorPoint = new Vector2(0.5, 0);
	GridContainer.Position = new UDim2(0.5, 0, 0, 0);
	GridContainer.Parent = Choices;

	const Instructions = new Instance("TextLabel");
	Instructions.BackgroundTransparency = 1;
	Instructions.Font = Enum.Font.SourceSans;
	Instructions.LayoutOrder = -1;
	Instructions.Name = "Instructions";
	Instructions.Text = "  Export type:";
	Instructions.TextColor3 = TEXT_COLOR_PRIMARY;
	Instructions.TextSize = 18;
	Instructions.TextTransparency = 0.13;
	Instructions.TextWrapped = true;
	Instructions.TextXAlignment = Enum.TextXAlignment.Left;
	Instructions.TextYAlignment = Enum.TextYAlignment.Center;
	Instructions.Size = new UDim2(1, -8, 0, 18);
	Instructions.ZIndex = 2;
	Instructions.Parent = GridContainer;

	const BottomHint = new Instance("TextLabel");
	BottomHint.BackgroundTransparency = 1;
	BottomHint.Font = Enum.Font.SourceSansSemibold;
	BottomHint.LayoutOrder = 100;
	BottomHint.Name = "BottomHint";
	BottomHint.Size = new UDim2(1, 0, 0, 36);
	BottomHint.Text = "Run `npx io-serve` with HTTP requests enabled to automatically place files in your project.";
	BottomHint.TextColor3 = TEXT_COLOR_SECONDARY;
	BottomHint.TextSize = 11;
	BottomHint.TextTransparency = 0.3;
	BottomHint.TextWrapped = true;
	BottomHint.ZIndex = 2;
	BottomHint.Parent = GridContainer;

	const UIGridLayout = new Instance("UIGridLayout");
	UIGridLayout.CellPadding = new UDim2(0, 0, 0, 0);
	UIGridLayout.CellSize = new UDim2(1, 0, 0, 35);
	UIGridLayout.SortOrder = Enum.SortOrder.LayoutOrder;
	UIGridLayout.FillDirection = Enum.FillDirection.Vertical;
	UIGridLayout.VerticalAlignment = Enum.VerticalAlignment.Top;

	// Generate Button
	const GeneratorFrame = new Instance("Frame");
	GeneratorFrame.BackgroundTransparency = 1;
	GeneratorFrame.Name = "GenerateButton";
	GeneratorFrame.Size = new UDim2(0, 200, 0, 50);
	GeneratorFrame.LayoutOrder = OPTIONS.size();
	GeneratorFrame.Parent = GridContainer;

	const GenerateImageLabel = new Instance("ImageLabel");
	GenerateImageLabel.AnchorPoint = new Vector2(0.5, 0.5);
	GenerateImageLabel.BackgroundTransparency = 1;
	GenerateImageLabel.Image = "rbxassetid://1934624205";
	GenerateImageLabel.ImageColor3 = Color3.fromRGB(226, 36, 26);
	GenerateImageLabel.Position = new UDim2(0.5, 0, 0.5, 0);
	GenerateImageLabel.ScaleType = Enum.ScaleType.Slice;
	GenerateImageLabel.Size = new UDim2(0.5, 0, 1, -4);
	GenerateImageLabel.SliceCenter = new Rect(8, 8, 248, 248);
	GenerateImageLabel.Parent = GeneratorFrame;

	const GenerateButton = new Instance("TextButton");
	GenerateButton.BackgroundTransparency = 1;
	GenerateButton.Font = Enum.Font.SourceSansBold;
	GenerateButton.Size = new UDim2(1, 0, 1, 0);
	GenerateButton.Text = "GENERATE";
	GenerateButton.TextColor3 = Color3.fromRGB(255, 255, 255);
	GenerateButton.TextSize = 20;
	GenerateButton.Parent = GeneratorFrame;

	// Output Frame
	const OutputFrame = new Instance("Frame");
	OutputFrame.BackgroundTransparency = 1;
	OutputFrame.Name = "OutputFrame";
	OutputFrame.Size = new UDim2(1, 0, 0.2, 0);
	OutputFrame.AnchorPoint = new Vector2(0.5, 0.5);
	OutputFrame.Position = new UDim2(0.5, 0, 0.75, 0);
	OutputFrame.LayoutOrder = OPTIONS.size() + 2;
	OutputFrame.Parent = Choices;

	const OutputScrollingFrame = new Instance("ScrollingFrame");
	OutputScrollingFrame.AnchorPoint = new Vector2(0.5, 0.5);
	OutputScrollingFrame.BackgroundColor3 = Color3.fromRGB(40, 40, 40);
	OutputScrollingFrame.BorderColor3 = Color3.fromRGB(60, 60, 60);
	OutputScrollingFrame.Position = new UDim2(0.5, 0, 0.5, 0);
	OutputScrollingFrame.Size = new UDim2(1, -16, 1, -8);
	OutputScrollingFrame.ScrollBarThickness = 3;
	OutputScrollingFrame.CanvasSize = new UDim2(0, 0, 0, 0);
	OutputScrollingFrame.AutomaticCanvasSize = Enum.AutomaticSize.Y;
	OutputScrollingFrame.Parent = OutputFrame;
	OutputScrollingFrame.CanvasSize = new UDim2(0, 0, 1, 0);


	const OutputText = new Instance("TextBox");
	OutputText.BackgroundTransparency = 1;
	OutputText.Font = Enum.Font.Code;
	OutputText.Name = "OutputText";
	OutputText.Size = new UDim2(1, -8, 0, 0);
	OutputText.Position = new UDim2(0, 4, 0, 0);
	OutputText.AutomaticSize = Enum.AutomaticSize.Y;
	OutputText.Text = "";
	OutputText.TextColor3 = Color3.fromRGB(220, 220, 220);
	OutputText.TextSize = 12;
	OutputText.TextWrapped = true;
	OutputText.TextXAlignment = Enum.TextXAlignment.Left;
	OutputText.TextYAlignment = Enum.TextYAlignment.Top;
	OutputText.Parent = OutputScrollingFrame;
	OutputText.TextEditable = false;
	OutputText.ClearTextOnFocus = false;


	// Parent setup
	Choices.Parent = Background;
	UIGridLayout.Parent = GridContainer;
	Indicator.Parent = Background;
	Background.Parent = parent;

	return {
		background: Background,
		choices: Choices,
		gridContainer: GridContainer,
		generateButton: GenerateButton,
		outputText: OutputText,
		uiGridLayout: UIGridLayout,
		generatorFrame: GeneratorFrame,
		outputFrame: OutputFrame,
	};
}

export interface OptionUI {
	button: TextButton;
	label: TextLabel;
}

export function createOptionUI(option: string, order: number, parent: Frame): OptionUI {
	const FullButton = new Instance("TextButton");
	FullButton.BackgroundTransparency = 1;
	FullButton.Font = Enum.Font.SourceSans;
	FullButton.Name = option;
	FullButton.Size = new UDim2(0, 200, 0, 50);
	FullButton.Text = "";
	FullButton.TextColor3 = TEXT_COLOR_PRIMARY;
	FullButton.TextSize = 14;
	FullButton.LayoutOrder = order;
	FullButton.Parent = parent;

	const GenerateType = new Instance("TextLabel");
	GenerateType.BackgroundTransparency = 1;
	GenerateType.Font = Enum.Font.SourceSans;
	GenerateType.LayoutOrder = 1;
	GenerateType.Name = option;
	GenerateType.Position = new UDim2(0, 48, 0, 0);
	GenerateType.Size = new UDim2(1, -GenerateType.Position.X.Offset, 1, 0);
	GenerateType.Text = option;
	GenerateType.TextColor3 = TEXT_COLOR_PRIMARY;
	GenerateType.TextSize = 18;
	GenerateType.TextTransparency = 0.13;
	GenerateType.TextXAlignment = Enum.TextXAlignment.Left;
	GenerateType.ZIndex = 11;
	GenerateType.Parent = FullButton;

	return {
		button: FullButton,
		label: GenerateType,
	};
}
