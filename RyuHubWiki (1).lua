--// RYU HUB :: WIKI ADD-ON
--// Paste above the code that builds your Wiki tab, then call:
--//     RyuHubWiki.Mount(yourWikiPageFrame)

local RyuHubWiki = (function()
	local RyuWiki = {}

	---------------------------------------------------------------------------
	-- PART 1: CONFIGURATION (safe to edit)
	---------------------------------------------------------------------------
	RyuWiki.Theme = {
		Background = Color3.fromRGB(14, 8, 10),
		Card = Color3.fromRGB(28, 13, 17),
		ImageBack = Color3.fromRGB(8, 4, 6),
		Crimson = Color3.fromRGB(176, 18, 44),
		CrimsonDark = Color3.fromRGB(78, 12, 26),
		Accent = Color3.fromRGB(255, 82, 104),
		Text = Color3.fromRGB(246, 234, 236),
		Muted = Color3.fromRGB(190, 158, 164),
	}

	RyuWiki.Layout = {
		TabHeight = 40,
		TabWidth = 128,
		CardMaxWidth = 560,
		ImageAspect = 1.6, -- width / height
		Gap = 10,
	}

	RyuWiki.Categories = {

		"Overview",
		"Skills",
		"NPC Directory",
		"Training Areas",
		"Weights",
		"Quest Guide",
		"Progression",
		"Shop Directory",
		"Guides & Tips",
	}

	-- File = start of the screenshot's filename. Replace Image after uploading.
	RyuWiki.Entries = {
		["Overview"] = {
			{
				Name = "Psychic Mountain",
				Caption = "Full view of the mountain",
				Description = "Tall cliffs with trees, a torii gate, a bridge and a glowing waterfall under a crescent moon.",
				File = "d8d0609f",
				Image = "rbxassetid://0",
			},
			{
				Name = "Crescent Moon",
				Caption = "Sky landmark",
				Description = "A pale crescent moon circled by glowing rings. Its purpose is unconfirmed.",
				File = "aaa9736f",
				Image = "rbxassetid://0",
			},
			{
				Name = "Sky Pillar",
				Caption = "Landmark (unconfirmed name)",
				Description = "A tall, narrow rock column rising from the sea to a cloud-like formation.",
				File = "3e9b3a0d",
				Image = "rbxassetid://0",
			},
			{
				Name = "Cloud Top Pool",
				Caption = "Landmark (unconfirmed name)",
				Description = "A ring of clouds around a green platform with a bright cyan square.",
				File = "418d36ef",
				Image = "rbxassetid://0",
			},
			{
				Name = "Cave Peak",
				Caption = "Landmark (unconfirmed name)",
				Description = "A pointed mountain in the sea with a cave opening at its base.",
				File = "82e2b4c8",
				Image = "rbxassetid://0",
			},
			{
				Name = "White Boulder",
				Caption = "Landmark (unconfirmed use)",
				Description = "A large pale rock on grassland near the shore.",
				File = "85820440",
				Image = "rbxassetid://0",
			},
			{
				Name = "Volcano",
				Caption = "Landmark",
				Description = "A dark volcano with a red crater, surrounded by sea.",
				File = "a69e775f",
				Image = "rbxassetid://0",
			},
			{
				Name = "Brick Building",
				Caption = "Town location (unconfirmed use)",
				Description = "A three-storey brick building with a lit glass entrance.",
				File = "3cd033d6",
				Image = "rbxassetid://0",
			},
			{
				Name = "Wooden Entrance",
				Caption = "Town location (unconfirmed use)",
				Description = "A wooden doorway under a hanging lamp.",
				File = "91a19acd",
				Image = "rbxassetid://0",
			},
		},
		["Skills"] = {
			{
				Name = "Flame Chains",
				Caption = "Effect (unconfirmed name)",
				Description = "Glowing orange chains crossed over a seated character.",
				File = "3525a180",
				Image = "rbxassetid://0",
			},
			{
				Name = "White Lock",
				Caption = "Effect (unconfirmed name)",
				Description = "A glowing white padlock held by dark chains.",
				File = "f3d7b08e",
				Image = "rbxassetid://0",
			},
			{
				Name = "Shadow Chains",
				Caption = "Effect (unconfirmed name)",
				Description = "Black chains with purple energy and floating cubes.",
				File = "d46045a5",
				Image = "rbxassetid://0",
			},
			{
				Name = "Green Lock",
				Caption = "Effect (unconfirmed name)",
				Description = "A bright keyhole symbol with yellow beams and a green aura.",
				File = "f49538f9",
				Image = "rbxassetid://0",
			},
			{
				Name = "Cyan Orb",
				Caption = "Orb (unconfirmed use)",
				Description = "A cyan sphere inside a broken ring of energy.",
				File = "10a504b0",
				Image = "rbxassetid://0",
			},
			{
				Name = "Sun Orb",
				Caption = "Orb (unconfirmed use)",
				Description = "A fiery orange sphere with rays of light.",
				File = "2553ccb4",
				Image = "rbxassetid://0",
			},
			{
				Name = "Green Orb",
				Caption = "Orb (unconfirmed use)",
				Description = "A green sphere with a glowing white arc.",
				File = "64d12652",
				Image = "rbxassetid://0",
			},
		},
		["NPC Directory"] = {
			{
				Name = "Bully",
				Caption = "Tier 1 | Recommended: 65M TP",
				Description = "Drop rate shown: Shard 80%, Armor 20% (x2).",
				File = "6f216805",
				Image = "rbxassetid://0",
			},
			{
				Name = "Gangster",
				Caption = "Tier 2 | Recommended: 12B TP",
				Description = "Drop rate shown: Shard 80%, Armor 20% (x2).",
				File = "97426723",
				Image = "rbxassetid://0",
			},
			{
				Name = "Crusher",
				Caption = "Tier 3 | Recommended: 1.03T TP",
				Description = "Drop rate shown: Shard 80%, Armor 20% (x2).",
				File = "dcc01716",
				Image = "rbxassetid://0",
			},
			{
				Name = "Scarface",
				Caption = "Tier 4 | Recommended: 7.8T TP",
				Description = "Drop rate shown: Shard 80%, Armor 20% (x2).",
				File = "7dbbb3b9",
				Image = "rbxassetid://0",
			},
			{
				Name = "The Bolt",
				Caption = "Tier 5 | Recommended: 420T TP",
				Description = "Drop rate shown: Shard 80%, Armor 20% (x2).",
				File = "bcdcbb9c",
				Image = "rbxassetid://0",
			},
			{
				Name = "Primal",
				Caption = "Tier 6 | Recommended: 41.5Qa TP",
				Description = "Drop rate shown: Shard 80%, Armor 20% (x2).",
				File = "eb257326",
				Image = "rbxassetid://0",
			},
			{
				Name = "Rogue",
				Caption = "Tier 7 | Recommended: 21.5Qi TP",
				Description = "Drop rate shown: Shard 80%, Armor 20% (x2).",
				File = "69712a20",
				Image = "rbxassetid://0",
			},
			{
				Name = "Slayer",
				Caption = "Tier 8 | Recommended: 490Qi TP",
				Description = "Drop rate shown: Shard 80%, Armor 20% (x2).",
				File = "d5bacd2a",
				Image = "rbxassetid://0",
			},
			{
				Name = "Shard Collector",
				Caption = "NPC",
				Description = "A dark winged figure with red glow, standing on a path between benches.",
				File = "6c1c40b4",
				Image = "rbxassetid://0",
			},
		},
		["Training Areas"] = {
			{
				Name = "Psychic Ledge Tree",
				Caption = "Requires 1M+ Psychic Power",
				Description = "A small tree with a red glow on a grass ledge.",
				File = "1b9dd2af",
				Image = "rbxassetid://0",
			},
			{
				Name = "Psychic Glow Tree",
				Caption = "Requires 1B+ Psychic Power",
				Description = "A tree with a yellow-green glow on a cliff ledge.",
				File = "5ba6b040",
				Image = "rbxassetid://0",
			},
			{
				Name = "Psychic Bridge",
				Caption = "Requires 1T+ Psychic Power",
				Description = "An orange wooden bridge between cliff walls.",
				File = "5937935e",
				Image = "rbxassetid://0",
			},
			{
				Name = "Psychic Lantern Tree",
				Caption = "Requires 100Qa+ Psychic Power",
				Description = "A tall tree beside a small glowing lantern.",
				File = "2f63dbcc",
				Image = "rbxassetid://0",
			},
			{
				Name = "Psychic Yin Yang Tree",
				Caption = "Requires 10Qi+ Psychic Power",
				Description = "A large tree beside a yin yang symbol.",
				File = "d5257c7e",
				Image = "rbxassetid://0",
			},
			{
				Name = "Psychic Golden Tree",
				Caption = "Requires 1Sx+ Psychic Power",
				Description = "A tree with bright golden leaves.",
				File = "d26b42fb",
				Image = "rbxassetid://0",
			},
			{
				Name = "Psychic Stone Head Tree",
				Caption = "Requires 250Sx+ Psychic Power",
				Description = "A dark tree beside a stone head with a purple glow.",
				File = "c7892b07",
				Image = "rbxassetid://0",
			},
			{
				Name = "Psychic Torii Gate",
				Caption = "Requires 60Sp+ Psychic Power",
				Description = "A red torii gate framing a glowing energy ring.",
				File = "0af17690",
				Image = "rbxassetid://0",
			},
			{
				Name = "Ice Bath",
				Caption = "Requires 100+ Body Toughness",
				Description = "A tub of icy cyan water on a wooden floor.",
				File = "10662b46",
				Image = "rbxassetid://0",
			},
			{
				Name = "Green Gas Chamber",
				Caption = "Requires 1B+ Body Toughness",
				Description = "A red-walled room filled with green gas.",
				File = "15cd2477",
				Image = "rbxassetid://0",
			},
			{
				Name = "Green Acid Pool",
				Caption = "Requires 100B+ Body Toughness",
				Description = "A glowing green pool in a red-walled room.",
				File = "5aed15ee",
				Image = "rbxassetid://0",
			},
			{
				Name = "Lava Pool",
				Caption = "Requires 10T+ Body Toughness",
				Description = "A molten red pool in a red-walled room.",
				File = "8100fcd9",
				Image = "rbxassetid://0",
			},
			{
				Name = "Fire Pit",
				Caption = "Requirement not shown",
				Description = "A burning pit inside a brick room.",
				File = "3b9e93a1",
				Image = "rbxassetid://0",
			},
			{
				Name = "Trampoline Room",
				Caption = "Use unconfirmed",
				Description = "A room with round trampolines and lounge chairs.",
				File = "4c6f5991",
				Image = "rbxassetid://0",
			},
			{
				Name = "Glowing Waterfall",
				Caption = "Requirement not shown",
				Description = "A bright cyan waterfall running down the cliffs.",
				File = "6c836dcb",
				Image = "rbxassetid://0",
			},
		},
		["Weights"] = {
			{
				Name = "Stone Barbell",
				Caption = "Name and requirement unconfirmed",
				Description = "Grey stone plates on a dark bar.",
				File = "19080371",
				Image = "rbxassetid://0",
			},
			{
				Name = "Orange Barbell",
				Caption = "Name and requirement unconfirmed",
				Description = "Bronze plates with glowing orange bands.",
				File = "933cedad",
				Image = "rbxassetid://0",
			},
			{
				Name = "Red Aura Barbell",
				Caption = "Name and requirement unconfirmed",
				Description = "Red patterned blocks with a red aura.",
				File = "fb15e33b",
				Image = "rbxassetid://0",
			},
			{
				Name = "White Glow Barbell",
				Caption = "Name and requirement unconfirmed",
				Description = "Radiant white plates with a swirling glow.",
				File = "f1ba0c9c",
				Image = "rbxassetid://0",
			},
			{
				Name = "Lava Barbell",
				Caption = "Name and requirement unconfirmed",
				Description = "Black and gold plates with molten cores.",
				File = "2fdc608d",
				Image = "rbxassetid://0",
			},
			{
				Name = "Purple Lightning Barbell",
				Caption = "Name and requirement unconfirmed",
				Description = "Neon purple plates crackling with lightning.",
				File = "466d768f",
				Image = "rbxassetid://0",
			},
			{
				Name = "Blue Vortex Barbell",
				Caption = "Name and requirement unconfirmed",
				Description = "Electric blue plates inside dark vortexes.",
				File = "eafe56dc",
				Image = "rbxassetid://0",
			},
		},
		["Quest Guide"] = {
			{
				Name = "Quest Details",
				Caption = "Not yet available",
				Description = "No quest objectives or rewards were provided. Add confirmed quests here.",
			},
		},
		["Progression"] = {
			{
				Name = "Psychic Power Path",
				Caption = "Training spot requirements",
				Description = "1M > 1B > 1T > 100Qa > 10Qi > 1Sx > 250Sx > 60Sp",
			},
			{
				Name = "Body Toughness Path",
				Caption = "Training spot requirements",
				Description = "100 (Ice Bath) > 1B (Green Gas) > 100B (Acid Pool) > 10T (Lava Pool)",
			},
			{
				Name = "Enemy Path",
				Caption = "Recommended TP by tier",
				Description = "1. Bully 65M\n2. Gangster 12B\n3. Crusher 1.03T\n4. Scarface 7.8T\n5. The Bolt 420T\n6. Primal 41.5Qa\n7. Rogue 21.5Qi\n8. Slayer 490Qi",
			},
		},
		["Shop Directory"] = {
			{
				Name = "Shop Keeper",
				Caption = "Shop NPC",
				Description = "Stands behind the shop counter. Items and prices are not shown.",
				File = "a61e0566",
				Image = "rbxassetid://0",
			},
		},
		["Guides & Tips"] = {
			{
				Name = "Check Requirements",
				Caption = "Training areas",
				Description = "Match your stat to the requirement shown above a training spot before using it.",
			},
			{
				Name = "Pick Your Fight",
				Caption = "Enemies",
				Description = "Compare your TP with an enemy's recommended TP in the NPC Directory.",
			},
			{
				Name = "Number Suffixes",
				Caption = "Smallest to largest",
				Description = "M, B, T, Qa, Qi, Sx, Sp",
			},
		},
	}

	---------------------------------------------------------------------------
	-- PART 2: UI RENDERING (no editing needed to add content)
	---------------------------------------------------------------------------
	function RyuWiki.Make(className, props, parent)
		local object = Instance.new(className)
		for key, value in pairs(props) do
			object[key] = value
		end
		object.Parent = parent
		return object
	end

	function RyuWiki.Round(target, radius)
		RyuWiki.Make("UICorner", { CornerRadius = UDim.new(0, radius) }, target)
	end

	function RyuWiki.Label(parent, order, value, size, color, font)
		return RyuWiki.Make("TextLabel", {
			BackgroundTransparency = 1,
			Size = UDim2.new(1, 0, 0, 0),
			AutomaticSize = Enum.AutomaticSize.Y,
			LayoutOrder = order,
			Text = value,
			TextSize = size,
			TextColor3 = color,
			Font = font,
			TextWrapped = true,
			TextXAlignment = Enum.TextXAlignment.Left,
		}, parent)
	end

	function RyuWiki.Card(entry, order)
		local theme = RyuWiki.Theme
		local card = RyuWiki.Make("Frame", {
			Name = "RyuWikiCard",
			BackgroundColor3 = theme.Card,
			BorderSizePixel = 0,
			Size = UDim2.new(1, -8, 0, 0),
			AutomaticSize = Enum.AutomaticSize.Y,
			LayoutOrder = order,
		}, RyuWiki.List)
		RyuWiki.Round(card, 10)
		RyuWiki.Make("UISizeConstraint", { MaxSize = Vector2.new(RyuWiki.Layout.CardMaxWidth, math.huge) }, card)
		RyuWiki.Make("UIStroke", { Color = theme.Crimson, Thickness = 1.5, Transparency = 0.25 }, card)
		RyuWiki.Make("UIPadding", {
			PaddingTop = UDim.new(0, 10), PaddingBottom = UDim.new(0, 10),
			PaddingLeft = UDim.new(0, 10), PaddingRight = UDim.new(0, 10),
		}, card)
		RyuWiki.Make("UIListLayout", { Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder }, card)

		if entry.Image then
			local picture = RyuWiki.Make("ImageLabel", {
				BackgroundColor3 = theme.ImageBack,
				BorderSizePixel = 0,
				Size = UDim2.new(1, 0, 0, 1000),
				LayoutOrder = 1,
				Image = entry.Image,
				ScaleType = Enum.ScaleType.Fit,
			}, card)
			RyuWiki.Round(picture, 8)
			RyuWiki.Make("UIAspectRatioConstraint", {
				AspectRatio = RyuWiki.Layout.ImageAspect,
				DominantAxis = Enum.DominantAxis.Width,
			}, picture)
			if entry.Image == "rbxassetid://0" then
				RyuWiki.Make("TextLabel", {
					BackgroundTransparency = 1,
					Size = UDim2.fromScale(1, 1),
					Text = "Image pending\n" .. entry.File,
					TextSize = 14,
					TextColor3 = theme.Muted,
					Font = Enum.Font.Gotham,
				}, picture)
			end
		end

		RyuWiki.Label(card, 2, entry.Name, 18, theme.Text, Enum.Font.GothamBold)
		RyuWiki.Label(card, 3, entry.Caption, 14, theme.Accent, Enum.Font.GothamMedium)
		RyuWiki.Label(card, 4, entry.Description, 13, theme.Muted, Enum.Font.Gotham)
	end

	function RyuWiki.Show(category)
		if not RyuWiki.List then
			return
		end
		for _, child in ipairs(RyuWiki.List:GetChildren()) do
			if child:IsA("GuiObject") then
				child:Destroy()
			end
		end
		for name, button in pairs(RyuWiki.Buttons) do
			button.BackgroundColor3 = name == category and RyuWiki.Theme.Crimson or RyuWiki.Theme.CrimsonDark
		end
		for index, entry in ipairs(RyuWiki.Entries[category] or {}) do
			RyuWiki.Card(entry, index)
		end
		RyuWiki.List.CanvasPosition = Vector2.new(0, 0)
	end

	function RyuWiki.Unmount()
		if RyuWiki.Root then
			RyuWiki.Root:Destroy()
		end
		RyuWiki.Root, RyuWiki.List, RyuWiki.Buttons = nil, nil, nil
	end

	function RyuWiki.Mount(parent)
		RyuWiki.Unmount()
		local theme, layout = RyuWiki.Theme, RyuWiki.Layout

		RyuWiki.Root = RyuWiki.Make("Frame", {
			Name = "RyuHubWikiRoot",
			BackgroundColor3 = theme.Background,
			BorderSizePixel = 0,
			Size = UDim2.fromScale(1, 1),
			ClipsDescendants = true,
		}, parent)
		RyuWiki.Round(RyuWiki.Root, 10)

		local tabs = RyuWiki.Make("ScrollingFrame", {
			Name = "RyuWikiTabs",
			BackgroundTransparency = 1,
			BorderSizePixel = 0,
			Position = UDim2.fromOffset(layout.Gap, layout.Gap),
			Size = UDim2.new(1, -2 * layout.Gap, 0, layout.TabHeight + 6),
			CanvasSize = UDim2.new(),
			AutomaticCanvasSize = Enum.AutomaticSize.X,
			ScrollingDirection = Enum.ScrollingDirection.X,
			ScrollBarThickness = 3,
			ScrollBarImageColor3 = theme.Accent,
		}, RyuWiki.Root)
		RyuWiki.Make("UIListLayout", {
			FillDirection = Enum.FillDirection.Horizontal,
			Padding = UDim.new(0, 6),
			SortOrder = Enum.SortOrder.LayoutOrder,
		}, tabs)

		RyuWiki.List = RyuWiki.Make("ScrollingFrame", {
			Name = "RyuWikiList",
			BackgroundTransparency = 1,
			BorderSizePixel = 0,
			Position = UDim2.fromOffset(layout.Gap, layout.TabHeight + 6 + 2 * layout.Gap),
			Size = UDim2.new(1, -2 * layout.Gap, 1, -(layout.TabHeight + 6 + 3 * layout.Gap)),
			CanvasSize = UDim2.new(),
			AutomaticCanvasSize = Enum.AutomaticSize.Y,
			ScrollingDirection = Enum.ScrollingDirection.Y,
			ScrollBarThickness = 4,
			ScrollBarImageColor3 = theme.Accent,
		}, RyuWiki.Root)
		RyuWiki.Make("UIListLayout", {
			Padding = UDim.new(0, layout.Gap),
			HorizontalAlignment = Enum.HorizontalAlignment.Center,
			SortOrder = Enum.SortOrder.LayoutOrder,
		}, RyuWiki.List)
		RyuWiki.Make("UIPadding", { PaddingTop = UDim.new(0, 3), PaddingBottom = UDim.new(0, 8) }, RyuWiki.List)

		RyuWiki.Buttons = {}
		for index, category in ipairs(RyuWiki.Categories) do
			local button = RyuWiki.Make("TextButton", {
				BackgroundColor3 = theme.CrimsonDark,
				BorderSizePixel = 0,
				Size = UDim2.fromOffset(layout.TabWidth, layout.TabHeight),
				LayoutOrder = index,
				Text = category,
				TextSize = 13,
				TextColor3 = theme.Text,
				Font = Enum.Font.GothamBold,
			}, tabs)
			RyuWiki.Round(button, 8)
			button.Activated:Connect(function()
				RyuWiki.Show(category)
			end)
			RyuWiki.Buttons[category] = button
		end

		RyuWiki.Show(RyuWiki.Categories[1])
		return RyuWiki.Root
	end

	return RyuWiki
end)()
