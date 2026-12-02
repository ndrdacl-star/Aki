--// =====================================================================
--// AKI Hub - Separated Stat Estimator (FS/BT/PSY) + Token Estimator
--// =====================================================================

local Players = game:GetService("Players")
local UserInputService = game:GetService("UserInputService")
local RunService = game:GetService("RunService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local VirtualUser = game:GetService("VirtualUser")

local player = Players.LocalPlayer

local CONFIG = {
	TITLE                 = "RYU",
	SUBTITLE              = "CRIMSON • HUB",
	AUTO_RESPAWN          = false,
	RETURN_ON_RESPAWN     = true,
	AUTO_EXECUTE_ENABLED  = false,

	-- Decal ID: 140365223312854
	BACKGROUND_IMAGE      = "rbxassetid://140365223312854",
	MINIMIZED_LOGO_IMAGE  = "rbxassetid://140365223312854",
	MINIMIZED_BUBBLE_SIZE = 50,

	-- Tool names for training tabs
	FS_TOOL_NAME          = "Fist Training",
	PSY_TOOL_NAME         = "Meditate",

	-- Stat estimator defaults (FS, BT, PSY, MS, JF, or AUTO)
	STAT_GOAL_MODE        = "AUTO", -- "AUTO", "FS", "BT", "PSY", "MS", "JF"
	STAT_GOAL_TARGET_TEXT = "1QA",
	STAT_MANUAL_GAIN_TEXT = "",

	-- Token estimator defaults (tokens/min * duration in mins/hours/days)
	TOKEN_PER_MIN_TEXT    = "500",
	TOKEN_DURATION_TEXT   = "60",
	TOKEN_DURATION_UNIT   = "MIN", -- "MIN", "HOUR", "DAY"
	TOKEN_GOAL_TARGET_TEXT = "",

	-- All farming & special locations (shown in Location tab)
	ALL_LOCATIONS         = {
		{ Name = "Stone",           Group = "Special", CFrame = CFrame.new(408, 272, 984) },
		{ Name = "Blue Crystal",    Group = "Special", CFrame = CFrame.new(-2276, 1943, 1058) },
		{ Name = "Blue Star 1B",    Group = "Special", CFrame = CFrame.new(1190, 4783, -2299) },
		{ Name = "Green Star 100B", Group = "Special", CFrame = CFrame.new(1379, 9262, 1629) },
		{ Name = "Red Star 10T",    Group = "Special", CFrame = CFrame.new(-385, 15648, 25) },
		{ Name = "100 BT",          Group = "BT",      CFrame = CFrame.new(365, 250, -447) },
		{ Name = "10K BT",          Group = "BT",      CFrame = CFrame.new(357, 264, -490) },
		{ Name = "100K BT",         Group = "BT",      CFrame = CFrame.new(1635, 260, 2248) },
		{ Name = "1M BT",           Group = "BT",      CFrame = CFrame.new(-2305, 976, 1074) },
		{ Name = "10M BT",          Group = "BT",      CFrame = CFrame.new(-2018, 714, -1868) },
		{ Name = "1B BT",           Group = "BT",      CFrame = CFrame.new(-253, 287, 983) },
		{ Name = "100B BT",         Group = "BT",      CFrame = CFrame.new(-279, 281, 989) },
		{ Name = "10T BT",          Group = "BT",      CFrame = CFrame.new(-283, 281, 1004) },
		{ Name = "Crystal (FS)",    Group = "FS",      CFrame = CFrame.new(-2276, 1943, 1058) },
		{ Name = "1B FS",           Group = "FS",      CFrame = CFrame.new(1190, 4783, -2299) },
		{ Name = "100B FS",         Group = "FS",      CFrame = CFrame.new(1376, 9273, 1652) },
		{ Name = "10T FS",          Group = "FS",      CFrame = CFrame.new(-385, 15648, 25) },
		{ Name = "1M PSY",          Group = "PSY",     CFrame = CFrame.new(-2528, 5486, -537) },
		{ Name = "1B PSY",          Group = "PSY",     CFrame = CFrame.new(-2564, 5501, -438) },
		{ Name = "1T PSY",          Group = "PSY",     CFrame = CFrame.new(-2582, 5516, -500) },
		{ Name = "1QA PSY",         Group = "PSY",     CFrame = CFrame.new(-2547, 5410, -484) },
	},

	-- Auto Farm Stats options (searchable dropdown)
	STAT_OPTIONS          = {
		{ Name = "Body Toughness • 100 BT",  Category = "BT",  SpotName = "100 BT",  Position = Vector3.new(365, 250, -447) },
		{ Name = "Body Toughness • 10K BT",  Category = "BT",  SpotName = "10K BT",  Position = Vector3.new(357, 264, -490) },
		{ Name = "Body Toughness • 100K BT", Category = "BT",  SpotName = "100K BT", Position = Vector3.new(1635, 260, 2248) },
		{ Name = "Body Toughness • 1M BT",   Category = "BT",  SpotName = "1M BT",   Position = Vector3.new(-2305, 976, 1074) },
		{ Name = "Body Toughness • 10M BT",  Category = "BT",  SpotName = "10M BT",  Position = Vector3.new(-2018, 714, -1868) },
		{ Name = "Body Toughness • 1B BT",   Category = "BT",  SpotName = "1B BT",   Position = Vector3.new(-253, 287, 983) },
		{ Name = "Body Toughness • 100B BT", Category = "BT",  SpotName = "100B BT", Position = Vector3.new(-279, 281, 989) },
		{ Name = "Body Toughness • 10T BT",  Category = "BT",  SpotName = "10T BT",  Position = Vector3.new(-283, 281, 1004) },
		{ Name = "Fist Strength • Stone",     Category = "FS",  SpotName = "Stone",   Position = Vector3.new(408, 272, 984) },
		{ Name = "Fist Strength • Crystal",   Category = "FS",  SpotName = "Crystal", Position = Vector3.new(-2276, 1943, 1058) },
		{ Name = "Fist Strength • 1B FS",     Category = "FS",  SpotName = "1B FS",   Position = Vector3.new(1190, 4783, -2299) },
		{ Name = "Fist Strength • 100B FS",   Category = "FS",  SpotName = "100B FS", Position = Vector3.new(1379, 9262, 1629) },
		{ Name = "Fist Strength • 10T FS",    Category = "FS",  SpotName = "10T FS",  Position = Vector3.new(-385, 15648, 25) },
		{ Name = "Psychic • 1M PSY",          Category = "PSY", SpotName = "1M PSY",  Position = Vector3.new(-2528, 5486, -537) },
		{ Name = "Psychic • 1B PSY",          Category = "PSY", SpotName = "1B PSY",  Position = Vector3.new(-2564, 5501, -438) },
		{ Name = "Psychic • 1T PSY",          Category = "PSY", SpotName = "1T PSY",  Position = Vector3.new(-2582, 5516, -500) },
		{ Name = "Psychic • 1QA PSY",         Category = "PSY", SpotName = "1QA PSY", Position = Vector3.new(-2547, 5410, -484) },
	},

	-- NPC Farming spots (Primal at 723, 2667, -3059)
	NPC_FARM_SPOTS        = {
		{ Name = "Bully",     Position = Vector3.new(473, 250, 710) },
		{ Name = "Gangster",  Position = Vector3.new(-293, 270, -220) },
		{ Name = "Crusher",   Position = Vector3.new(-363, 247, -721) },
		{ Name = "Scarface",  Position = Vector3.new(-2272, 246, 577) },
		{ Name = "The Bolt",  Position = Vector3.new(-2200, 241, 1412) },
		{ Name = "Primal",    Position = Vector3.new(723, 2667, -3059) },
	},
	SPOT_OFFSET           = Vector3.new(0, 0, 0),
	MAX_NPC_RANGE         = 800,
	NPC_SCAN_INTERVAL     = 0.35,
	NPC_CACHE_REFRESH     = 1.75,

	-- Bring NPC settings
	BRING_NPC_ENABLED     = false,
	BRING_ONLY_SELECTED   = false,
	BRING_DISTANCE        = 8,
	BRING_MAX_COUNT       = 8,
	BRING_INTERVAL        = 0.16,

	-- Sphere Punch skill settings
	SPHERE_PUNCH_ENABLED  = true,
	USE_FIXED_SPHERE_POS  = false,
	FIXED_SPHERE_POS      = Vector3.new(-10327.18359375, 1555.063720703125, 7067.6455078125),
	SKILL_DELAY           = 0.32,

	-- Extra settings
	ANTI_AFK_ENABLED      = false,
	SHOW_FPS_ENABLED      = false,
	HIDE_NAME_ENABLED     = false,
	FAKE_USERNAME         = "",
	MIN_W                 = 420,
	MIN_H                 = 265,
	SMALL_W               = 460,
	SMALL_H               = 300,
	DEFAULT_W             = 600,
	DEFAULT_H             = 385,
}

local C = {
	bg         = Color3.fromRGB(10, 11, 15),
	sidebar    = Color3.fromRGB(15, 16, 22),
	card       = Color3.fromRGB(20, 22, 30),
	cardAlt    = Color3.fromRGB(16, 18, 25),
	dropdownBg = Color3.fromRGB(14, 15, 21),
	header     = Color3.fromRGB(15, 17, 23),
	stroke     = Color3.fromRGB(78, 82, 102),
	accent     = Color3.fromRGB(228, 62, 74),
	accentSoft = Color3.fromRGB(135, 38, 48),
	text       = Color3.fromRGB(247, 248, 252),
	sub        = Color3.fromRGB(164, 169, 186),
	pillOff    = Color3.fromRGB(40, 43, 56),
	pillOn     = Color3.fromRGB(52, 156, 102),
	knob       = Color3.fromRGB(248, 249, 252),
	navActive  = Color3.fromRGB(36, 28, 35),
	navIdle    = Color3.fromRGB(15, 16, 22),
	btnIdle    = Color3.fromRGB(28, 31, 41),
	btnHover   = Color3.fromRGB(42, 46, 60),
	btnActive  = Color3.fromRGB(172, 44, 58),
}

local TWEEN_FAST   = TweenInfo.new(0.14, Enum.EasingStyle.Quint, Enum.EasingDirection.Out)
local TWEEN_MED    = TweenInfo.new(0.22, Enum.EasingStyle.Quint, Enum.EasingDirection.Out)
local TWEEN_WINDOW = TweenInfo.new(0.26, Enum.EasingStyle.Quint, Enum.EasingDirection.Out)

local npcFarmEnabled = false
local bringNpcActive = CONFIG.BRING_NPC_ENABLED
local bringOnlySelected = CONFIG.BRING_ONLY_SELECTED
local spherePunchActive = CONFIG.SPHERE_PUNCH_ENABLED
local selectedNpcIndex = 1
local selectedStatIndex = 1
local statFarmEnabled = false

local statGoalMode = CONFIG.STAT_GOAL_MODE
local statGoalTargetText = CONFIG.STAT_GOAL_TARGET_TEXT
local statManualGainText = CONFIG.STAT_MANUAL_GAIN_TEXT
local detectedActiveStatKey = "FS"

local tokenPerMinText = CONFIG.TOKEN_PER_MIN_TEXT
local tokenDurationText = CONFIG.TOKEN_DURATION_TEXT
local tokenDurationUnit = CONFIG.TOKEN_DURATION_UNIT -- "MIN", "HOUR", "DAY"
local tokenGoalTargetText = CONFIG.TOKEN_GOAL_TARGET_TEXT

local lastGrindToolName = nil
local lastGrindPosition = nil
local lastGrindLabel = nil

local logEntries = {}
local logListHolder = nil
local isSmallSize = false
local isAnimatingWindow = false
local pendingRespawnReturn = nil
local autoExecQueued = false

local cachedTargetModel = nil
local cachedTargetPart = nil
local lastNpcScanTime = 0
local lastCacheRebuildTime = 0
local npcCache = {} -- { { Model = Model, Hum = Humanoid, Root = BasePart, LowerName = string } }
local npcCacheSet = {}

local cachedRemoteEvent = nil
local lastRemoteLookupTime = 0

local copiedTargetUserId = nil
local copiedTargetPlayer = nil
local originalDescriptionCache = nil
local nameOverrideConn = nil

--// Suffix & Number Parsing / Formatting Helpers
local SUFFIX_POWERS = {
	[""]   = 0,
	["K"]  = 3,
	["M"]  = 6,
	["B"]  = 9,
	["T"]  = 12,
	["QA"] = 15,
	["QI"] = 18,
	["SX"] = 21,
	["SP"] = 24,
	["OC"] = 27,
	["NO"] = 30,
	["DC"] = 33,
	["UD"] = 36,
	["DD"] = 39,
}

local FORMAT_SUFFIXES = {
	{ Power = 39, Label = "DD" },
	{ Power = 36, Label = "UD" },
	{ Power = 33, Label = "DC" },
	{ Power = 30, Label = "NO" },
	{ Power = 27, Label = "OC" },
	{ Power = 24, Label = "SP" },
	{ Power = 21, Label = "SX" },
	{ Power = 18, Label = "QI" },
	{ Power = 15, Label = "QA" },
	{ Power = 12, Label = "T"  },
	{ Power = 9,  Label = "B"  },
	{ Power = 6,  Label = "M"  },
	{ Power = 3,  Label = "K"  },
}

local function parseShortNumber(rawStr)
	if type(rawStr) == "number" then
		return rawStr
	end
	if type(rawStr) ~= "string" then
		return nil
	end
	local cleaned = string.upper(string.gsub(rawStr, "[%s_,]", ""))
	if cleaned == "" then
		return nil
	end

	local numPart, sufPart = string.match(cleaned, "^([+-]?%d*%.?%d+)([A-Z]*)$")
	local baseNum = tonumber(numPart)
	if not baseNum then
		return nil
	end

	local power = SUFFIX_POWERS[sufPart or ""]
	if power == nil then
		return nil
	end

	return baseNum * (10 ^ power)
end

local function formatShortNumber(val)
	if type(val) ~= "number" or val ~= val then
		return "0"
	end
	if val == math.huge or val == -math.huge then
		return val > 0 and "INF" or "-INF"
	end
	local sign = val < 0 and "-" or ""
	local absVal = math.abs(val)

	for _, entry in ipairs(FORMAT_SUFFIXES) do
		local unit = 10 ^ entry.Power
		if absVal >= unit then
			local scaled = absVal / unit
			if scaled >= 100 then
				return string.format("%s%.0f%s", sign, scaled, entry.Label)
			elseif scaled >= 10 then
				return string.format("%s%.1f%s", sign, scaled, entry.Label)
			else
				return string.format("%s%.2f%s", sign, scaled, entry.Label)
			end
		end
	end

	if absVal >= 1000 then
		return string.format("%s%.0f", sign, absVal)
	elseif absVal > 0 and absVal < 1 then
		return string.format("%s%.2f", sign, absVal)
	end
	return string.format("%s%.1f", sign, absVal)
end

local function formatInterval(sec)
	if not sec or sec <= 0 then
		return "--"
	end
	if sec < 1 then
		return string.format("%.2fs", sec)
	elseif sec < 60 then
		return string.format("%.1fs", sec)
	else
		return string.format("%.1fm", sec / 60)
	end
end

local function formatDuration(seconds)
	if seconds == nil or seconds ~= seconds then
		return "--"
	end
	if seconds <= 0 then
		return "Done (0s)"
	end
	if seconds == math.huge or seconds > (100 * 365 * 86400) then
		return "> 100y (No gain)"
	end

	local total = math.floor(seconds + 0.5)
	local days = math.floor(total / 86400)
	local hours = math.floor((total % 86400) / 3600)
	local mins = math.floor((total % 3600) / 60)
	local secs = total % 60

	if days > 0 then
		return string.format("%dd %dh %dm", days, hours, mins)
	elseif hours > 0 then
		return string.format("%dh %dm %ds", hours, mins, secs)
	elseif mins > 0 then
		return string.format("%dm %ds", mins, secs)
	else
		return string.format("%ds", secs)
	end
end

--// Stat Reader (Cached containers for low overhead)
local STAT_ALIASES = {
	FS     = { "fiststrength", "fs", "fist", "strength" },
	BT     = { "bodytoughness", "bt", "toughness", "body" },
	PSY    = { "psychic", "psy", "mind" },
	MS     = { "movementspeed", "ms", "speed", "walkspeed" },
	JF     = { "jumpforce", "jf", "jump", "jumppower" },
	TOKENS = { "tokens", "token", "coins", "gems" },
}

local STAT_OBJ_CACHE = {}
local lastStatScanTime = 0

local function extractNumberFromText(txt)
	if type(txt) ~= "string" then return nil end
	local clean = string.gsub(txt, "[%s_,]", "")
	local numStr, sufStr = string.match(string.upper(clean), "([+-]?%d+%.?%d*)([A-Z]*)")
	if not numStr then return nil end
	local n = tonumber(numStr)
	if not n then return nil end
	if sufStr and sufStr ~= "" and SUFFIX_POWERS[sufStr] ~= nil then
		return n * (10 ^ SUFFIX_POWERS[sufStr])
	end
	return n
end

local function parseStatValueObject(obj)
	if not obj or not obj.Parent then return nil end
	if obj:IsA("NumberValue") or obj:IsA("IntValue") then
		return tonumber(obj.Value)
	elseif obj:IsA("StringValue") then
		return parseShortNumber(obj.Value) or extractNumberFromText(obj.Value)
	elseif obj:IsA("TextLabel") or obj:IsA("TextBox") then
		return extractNumberFromText(obj.Text)
	end
	return nil
end

local function discoverStatObject(statKey)
	local aliases = STAT_ALIASES[statKey] or { string.lower(statKey) }
	local containers = {
		player:FindFirstChild("leaderstats"),
		player:FindFirstChild("Stats"),
		player:FindFirstChild("Data"),
		player:FindFirstChild("PlayerStats"),
		player:FindFirstChild("Values"),
	}

	for _, container in ipairs(containers) do
		if container then
			for _, alias in ipairs(aliases) do
				for _, child in ipairs(container:GetDescendants()) do
					if string.lower(child.Name) == alias and parseStatValueObject(child) ~= nil then
						return child
					end
				end
			end
			for _, alias in ipairs(aliases) do
				for _, child in ipairs(container:GetDescendants()) do
					if string.find(string.lower(child.Name), alias, 1, true) and parseStatValueObject(child) ~= nil then
						return child
					end
				end
			end
		end
	end

	return nil
end

local function readPlayerStatValue(statKey)
	local cachedObj = STAT_OBJ_CACHE[statKey]
	if cachedObj and cachedObj.Parent then
		local val = parseStatValueObject(cachedObj)
		if val ~= nil then
			return val
		end
		STAT_OBJ_CACHE[statKey] = nil
	end

	local now = os.clock()
	if (now - lastStatScanTime) >= 1.5 then
		lastStatScanTime = now
		local found = discoverStatObject(statKey)
		if found then
			STAT_OBJ_CACHE[statKey] = found
			local val = parseStatValueObject(found)
			if val ~= nil then return val end
		end
	end

	local aliases = STAT_ALIASES[statKey] or { string.lower(statKey) }
	for _, alias in ipairs(aliases) do
		for attrName, attrVal in pairs(player:GetAttributes()) do
			if string.lower(attrName) == alias or string.find(string.lower(attrName), alias, 1, true) then
				if type(attrVal) == "number" then return attrVal end
				if type(attrVal) == "string" then
					local v = parseShortNumber(attrVal) or extractNumberFromText(attrVal)
					if v then return v end
				end
			end
		end
	end

	if statKey == "MS" then
		local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
		if hum then return hum.WalkSpeed end
	elseif statKey == "JF" then
		local hum = player.Character and player.Character:FindFirstChildOfClass("Humanoid")
		if hum then
			return hum.UseJumpPower and hum.JumpPower or hum.JumpHeight
		end
	end

	return 0
end

--// Gain & Tick Interval Tracker per Stat
local gainTrackers = {}
for k, _ in pairs(STAT_ALIASES) do
	gainTrackers[k] = {
		Initialized = false,
		LastValue = 0,
		LastGainTime = nil,
		LastGainAmount = 0,
		MeasuredInterval = nil,
		RatePerSec = 0,
	}
end

local function updateGainTracker(statKey, currentVal)
	local tr = gainTrackers[statKey]
	if not tr then return false end
	local now = os.clock()

	if not tr.Initialized then
		tr.Initialized = true
		tr.LastValue = currentVal
		return false
	end

	local deltaVal = currentVal - tr.LastValue
	if deltaVal > 0 then
		if tr.LastGainTime then
			local interval = math.max(0.05, now - tr.LastGainTime)
			if tr.MeasuredInterval then
				tr.MeasuredInterval = (tr.MeasuredInterval * 0.5) + (interval * 0.5)
			else
				tr.MeasuredInterval = interval
			end
		else
			tr.MeasuredInterval = tr.MeasuredInterval or 1.0
		end

		tr.LastGainTime = now
		tr.LastGainAmount = deltaVal
		tr.LastValue = currentVal
		tr.RatePerSec = deltaVal / math.max(0.05, tr.MeasuredInterval or 1.0)
		return true
	elseif deltaVal < 0 then
		tr.LastValue = currentVal
		tr.LastGainTime = now
	end

	return false
end

local function makeInstance(class, props, parent)
	local inst = Instance.new(class)
	for k, v in pairs(props) do
		inst[k] = v
	end
	inst.Parent = parent
	return inst
end

local function tween(inst, info, props)
	local t = TweenService:Create(inst, info, props)
	t:Play()
	return t
end

local function round(parent, radius)
	return makeInstance("UICorner", { CornerRadius = UDim.new(0, radius or 16) }, parent)
end

local function sphere(parent)
	return makeInstance("UICorner", { CornerRadius = UDim.new(1, 0) }, parent)
end

local function border(parent, color, thickness, transparency)
	return makeInstance("UIStroke", {
		Color = color or C.stroke,
		Thickness = thickness or 1,
		Transparency = transparency or 0.45,
	}, parent)
end

local function applyButtonHover(btn, activeGetter)
	btn.MouseEnter:Connect(function()
		if activeGetter and activeGetter() then return end
		tween(btn, TWEEN_FAST, { BackgroundColor3 = C.btnHover })
	end)
	btn.MouseLeave:Connect(function()
		if activeGetter and activeGetter() then
			tween(btn, TWEEN_FAST, { BackgroundColor3 = C.btnActive })
		else
			tween(btn, TWEEN_FAST, { BackgroundColor3 = C.btnIdle })
		end
	end)
end

local function getCurrentlyEquippedToolName()
	local char = player.Character
	if not char then return nil end
	for _, child in ipairs(char:GetChildren()) do
		if child:IsA("Tool") then
			return child.Name
		end
	end
	return nil
end

local function findToolInstance(nameOrCandidates)
	local char = player.Character
	local bp = player:FindFirstChild("Backpack")
	local names = type(nameOrCandidates) == "table" and nameOrCandidates or { tostring(nameOrCandidates or "") }

	for _, candidate in ipairs(names) do
		if candidate ~= "" then
			if char then
				local direct = char:FindFirstChild(candidate)
				if direct and direct:IsA("Tool") then return direct end
			end
			if bp then
				local direct = bp:FindFirstChild(candidate)
				if direct and direct:IsA("Tool") then return direct end
			end
		end
	end

	for _, candidate in ipairs(names) do
		local lower = string.lower(candidate or "")
		if lower ~= "" then
			for _, container in ipairs({ char, bp }) do
				if container then
					for _, tool in ipairs(container:GetChildren()) do
						if tool:IsA("Tool") and string.find(string.lower(tool.Name), lower, 1, true) then
							return tool
						end
					end
				end
			end
		end
	end

	return nil
end

local function equipToolByName(toolName)
	if not toolName or toolName == "" then return nil end
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	if not (char and hum) then return nil end

	local tool = findToolInstance(toolName)
	if not tool then return nil end

	if tool.Parent ~= char then
		pcall(function()
			hum:EquipTool(tool)
		end)
	end
	return tool
end

local function recordGrindState(pos, label, toolName)
	if pos then
		lastGrindPosition = pos
	elseif player.Character and player.Character:FindFirstChild("HumanoidRootPart") then
		lastGrindPosition = player.Character.HumanoidRootPart.Position
	end
	if label then
		lastGrindLabel = label
	end
	local activeTool = toolName or getCurrentlyEquippedToolName()
	if activeTool and activeTool ~= "" then
		lastGrindToolName = activeTool
	end
end

local function makeScrollList(parent, visible)
	local sf = makeInstance("ScrollingFrame", {
		Size = UDim2.fromScale(1, 1),
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		ScrollingEnabled = true,
		Active = true,
		ElasticBehavior = Enum.ElasticBehavior.WhenScrollable,
		ScrollBarThickness = 3,
		ScrollBarImageColor3 = C.accent,
		CanvasSize = UDim2.fromOffset(0, 0),
		AutomaticCanvasSize = Enum.AutomaticSize.Y,
		Visible = visible == true,
	}, parent)

	makeInstance("UIListLayout", {
		Padding = UDim.new(0, 8),
		SortOrder = Enum.SortOrder.LayoutOrder,
	}, sf)

	makeInstance("UIPadding", {
		PaddingLeft = UDim.new(0, 2),
		PaddingRight = UDim.new(0, 6),
		PaddingBottom = UDim.new(0, 14),
	}, sf)

	return sf
end

local function makeBadge(parent, symbol, accentColor)
	local badge = makeInstance("Frame", {
		AnchorPoint = Vector2.new(0, 0.5),
		Position = UDim2.new(0, 12, 0.5, 0),
		Size = UDim2.fromOffset(32, 32),
		BackgroundColor3 = C.cardAlt,
		BorderSizePixel = 0,
	}, parent)
	sphere(badge)
	border(badge, accentColor or C.stroke, 1.1, 0.35)

	makeInstance("TextLabel", {
		Size = UDim2.fromScale(1, 1),
		BackgroundTransparency = 1,
		Text = symbol,
		TextColor3 = accentColor or C.text,
		TextSize = 13,
		Font = Enum.Font.GothamBlack,
	}, badge)

	return badge
end

local function makeToggleRow(parent, order, symbol, titleText, descText, initialState, onChanged)
	local row = makeInstance("Frame", {
		LayoutOrder = order,
		Size = UDim2.new(1, 0, 0, 66),
		BackgroundColor3 = C.card,
		BackgroundTransparency = 0.08,
		BorderSizePixel = 0,
	}, parent)
	round(row, 16)
	border(row)

	makeBadge(row, symbol, C.accent)

	makeInstance("TextLabel", {
		Position = UDim2.fromOffset(52, 10),
		Size = UDim2.new(1, -118, 0, 18),
		BackgroundTransparency = 1,
		Text = titleText,
		TextColor3 = C.text,
		TextSize = 13,
		Font = Enum.Font.GothamBold,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextTruncate = Enum.TextTruncate.AtEnd,
	}, row)

	makeInstance("TextLabel", {
		Position = UDim2.fromOffset(52, 29),
		Size = UDim2.new(1, -118, 0, 28),
		BackgroundTransparency = 1,
		Text = descText,
		TextColor3 = C.sub,
		TextSize = 10,
		Font = Enum.Font.Gotham,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextWrapped = true,
	}, row)

	local state = initialState == true
	local pill = makeInstance("TextButton", {
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.new(1, -12, 0.5, 0),
		Size = UDim2.fromOffset(48, 26),
		BackgroundColor3 = state and C.pillOn or C.pillOff,
		AutoButtonColor = false,
		Text = "",
	}, row)
	sphere(pill)
	border(pill)

	local knobOnPos = UDim2.new(1, -23, 0.5, 0)
	local knobOffPos = UDim2.new(0, 3, 0.5, 0)

	local knob = makeInstance("Frame", {
		AnchorPoint = Vector2.new(0, 0.5),
		Position = state and knobOnPos or knobOffPos,
		Size = UDim2.fromOffset(20, 20),
		BackgroundColor3 = C.knob,
		BorderSizePixel = 0,
	}, pill)
	sphere(knob)

	local function setState(newVal, silent)
		state = newVal == true
		tween(pill, TWEEN_FAST, { BackgroundColor3 = state and C.pillOn or C.pillOff })
		tween(knob, TWEEN_FAST, { Position = state and knobOnPos or knobOffPos })
		if not silent and onChanged then
			onChanged(state)
		end
	end

	pill.MouseButton1Click:Connect(function()
		setState(not state, false)
	end)

	return row, setState
end

local function makeActionRow(parent, order, symbol, titleText, descText, btnLabel, onClick)
	local row = makeInstance("Frame", {
		LayoutOrder = order,
		Size = UDim2.new(1, 0, 0, 62),
		BackgroundColor3 = C.card,
		BackgroundTransparency = 0.08,
		BorderSizePixel = 0,
	}, parent)
	round(row, 16)
	border(row)

	makeBadge(row, symbol, C.text)

	makeInstance("TextLabel", {
		Position = UDim2.fromOffset(52, 9),
		Size = UDim2.new(1, -142, 0, 18),
		BackgroundTransparency = 1,
		Text = titleText,
		TextColor3 = C.text,
		TextSize = 13,
		Font = Enum.Font.GothamBold,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextTruncate = Enum.TextTruncate.AtEnd,
	}, row)

	makeInstance("TextLabel", {
		Position = UDim2.fromOffset(52, 27),
		Size = UDim2.new(1, -142, 0, 26),
		BackgroundTransparency = 1,
		Text = descText,
		TextColor3 = C.sub,
		TextSize = 10,
		Font = Enum.Font.Gotham,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextWrapped = true,
	}, row)

	local btn = makeInstance("TextButton", {
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.new(1, -12, 0.5, 0),
		Size = UDim2.fromOffset(78, 28),
		BackgroundColor3 = C.btnIdle,
		AutoButtonColor = false,
		Text = btnLabel,
		TextColor3 = C.text,
		TextSize = 10,
		Font = Enum.Font.GothamBold,
	}, row)
	sphere(btn)
	border(btn)
	applyButtonHover(btn)

	btn.MouseButton1Click:Connect(function()
		if onClick then onClick() end
	end)

	return row, btn
end

local function makeSearchDropdownRow(parent, order, symbol, titleText, descText, getItemsFn, initialIndex, onSelect)
	local holder = makeInstance("Frame", {
		LayoutOrder = order,
		Size = UDim2.new(1, 0, 0, 68),
		BackgroundTransparency = 1,
		ClipsDescendants = false,
		ZIndex = 15,
	}, parent)

	local card = makeInstance("Frame", {
		Size = UDim2.new(1, 0, 0, 66),
		BackgroundColor3 = C.card,
		BackgroundTransparency = 0.08,
		BorderSizePixel = 0,
		ZIndex = 15,
	}, holder)
	round(card, 16)
	border(card)

	makeBadge(card, symbol, C.text)

	makeInstance("TextLabel", {
		Position = UDim2.fromOffset(52, 10),
		Size = UDim2.new(1, -214, 0, 18),
		BackgroundTransparency = 1,
		Text = titleText,
		TextColor3 = C.text,
		TextSize = 13,
		Font = Enum.Font.GothamBold,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextTruncate = Enum.TextTruncate.AtEnd,
		ZIndex = 16,
	}, card)

	makeInstance("TextLabel", {
		Position = UDim2.fromOffset(52, 29),
		Size = UDim2.new(1, -214, 0, 28),
		BackgroundTransparency = 1,
		Text = descText,
		TextColor3 = C.sub,
		TextSize = 10,
		Font = Enum.Font.Gotham,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextWrapped = true,
		ZIndex = 16,
	}, card)

	local function itemsList()
		return getItemsFn() or {}
	end

	local currentIdx = math.max(1, initialIndex or 1)
	local open = false

	local selectorBtn = makeInstance("TextButton", {
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.new(1, -12, 0.5, 0),
		Size = UDim2.fromOffset(154, 32),
		BackgroundColor3 = C.cardAlt,
		AutoButtonColor = false,
		Text = "  Select   v",
		TextColor3 = C.text,
		TextSize = 11,
		Font = Enum.Font.GothamBold,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextTruncate = Enum.TextTruncate.AtEnd,
		ZIndex = 17,
	}, card)
	round(selectorBtn, 12)
	border(selectorBtn, C.stroke, 1, 0.35)

	local menu = makeInstance("Frame", {
		Position = UDim2.new(1, -166, 0, 68),
		Size = UDim2.fromOffset(154, 168),
		BackgroundColor3 = C.dropdownBg,
		BorderSizePixel = 0,
		Visible = false,
		ClipsDescendants = true,
		ZIndex = 60,
	}, holder)
	round(menu, 14)
	border(menu, C.stroke, 1.1, 0.25)

	local searchBox = makeInstance("TextBox", {
		Position = UDim2.fromOffset(6, 6),
		Size = UDim2.new(1, -12, 0, 24),
		BackgroundColor3 = C.card,
		Text = "",
		PlaceholderText = "Search...",
		TextColor3 = C.text,
		PlaceholderColor3 = C.sub,
		TextSize = 11,
		Font = Enum.Font.Gotham,
		ClearTextOnFocus = false,
		ZIndex = 61,
	}, menu)
	round(searchBox, 9)
	border(searchBox, C.stroke, 1, 0.5)

	local optScroll = makeInstance("ScrollingFrame", {
		Position = UDim2.fromOffset(4, 34),
		Size = UDim2.new(1, -8, 1, -38),
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		ScrollingEnabled = true,
		Active = true,
		ScrollBarThickness = 2,
		ScrollBarImageColor3 = C.accent,
		CanvasSize = UDim2.fromOffset(0, 0),
		AutomaticCanvasSize = Enum.AutomaticSize.Y,
		ZIndex = 61,
	}, menu)

	makeInstance("UIListLayout", {
		Padding = UDim.new(0, 3),
		SortOrder = Enum.SortOrder.LayoutOrder,
	}, optScroll)

	local function refreshSelectorLabel()
		local list = itemsList()
		currentIdx = math.clamp(currentIdx, 1, math.max(1, #list))
		local chosen = list[currentIdx]
		local label = chosen and chosen.Name or "None available"
		selectorBtn.Text = "  " .. label .. (open and "   ^" or "   v")
	end

	local function rebuildOptions(query)
		local list = itemsList()
		currentIdx = math.clamp(currentIdx, 1, math.max(1, #list))
		for _, child in ipairs(optScroll:GetChildren()) do
			if child:IsA("TextButton") then
				child:Destroy()
			end
		end
		local q = string.lower(query or "")
		for idx, item in ipairs(list) do
			if q == "" or string.find(string.lower(item.Name), q, 1, true) then
				local isSel = (idx == currentIdx)
				local optBtn = makeInstance("TextButton", {
					LayoutOrder = idx,
					Size = UDim2.new(1, 0, 0, 24),
					BackgroundColor3 = isSel and C.btnIdle or C.dropdownBg,
					AutoButtonColor = false,
					Text = "  " .. item.Name .. (isSel and "  ✓" or ""),
					TextColor3 = isSel and C.text or C.sub,
					TextSize = 10,
					Font = isSel and Enum.Font.GothamBold or Enum.Font.GothamMedium,
					TextXAlignment = Enum.TextXAlignment.Left,
					TextTruncate = Enum.TextTruncate.AtEnd,
					ZIndex = 62,
				}, optScroll)
				round(optBtn, 8)

				optBtn.MouseEnter:Connect(function()
					optBtn.BackgroundColor3 = C.btnHover
					optBtn.TextColor3 = C.text
				end)
				optBtn.MouseLeave:Connect(function()
					optBtn.BackgroundColor3 = (idx == currentIdx) and C.btnIdle or C.dropdownBg
					optBtn.TextColor3 = (idx == currentIdx) and C.text or C.sub
				end)
				optBtn.MouseButton1Click:Connect(function()
					currentIdx = idx
					open = false
					menu.Visible = false
					holder.Size = UDim2.new(1, 0, 0, 68)
					refreshSelectorLabel()
					if onSelect then
						onSelect(idx, item)
					end
				end)
			end
		end
	end

	local function setOpen(val)
		open = val == true
		menu.Visible = open
		holder.Size = open and UDim2.new(1, 0, 0, 240) or UDim2.new(1, 0, 0, 68)
		if open then
			searchBox.Text = ""
			rebuildOptions("")
		end
		refreshSelectorLabel()
	end

	selectorBtn.MouseButton1Click:Connect(function()
		setOpen(not open)
	end)

	searchBox:GetPropertyChangedSignal("Text"):Connect(function()
		rebuildOptions(searchBox.Text)
	end)

	refreshSelectorLabel()
	rebuildOptions("")

	return holder, function(newIdx)
		local list = itemsList()
		currentIdx = math.clamp(newIdx or 1, 1, math.max(1, #list))
		refreshSelectorLabel()
		if open then
			rebuildOptions(searchBox.Text)
		end
	end, function()
		local list = itemsList()
		currentIdx = math.clamp(currentIdx, 1, math.max(1, #list))
		return list[currentIdx], currentIdx
	end
end

local function refreshLogsUI()
	if not logListHolder then return end
	for _, child in ipairs(logListHolder:GetChildren()) do
		if child:IsA("TextLabel") then
			child:Destroy()
		end
	end
	for idx, entry in ipairs(logEntries) do
		local lbl = makeInstance("TextLabel", {
			LayoutOrder = idx,
			Size = UDim2.new(1, 0, 0, 24),
			BackgroundColor3 = C.cardAlt,
			BorderSizePixel = 0,
			Text = "   " .. entry,
			TextColor3 = C.sub,
			TextSize = 10,
			Font = Enum.Font.GothamMedium,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextTruncate = Enum.TextTruncate.AtEnd,
		}, logListHolder)
		sphere(lbl)
	end
end

local function pushLog(msg)
	local stamp = os.date("%H:%M:%S")
	table.insert(logEntries, 1, string.format("[%s] %s", stamp, msg))
	if #logEntries > 50 then
		table.remove(logEntries)
	end
	refreshLogsUI()
end

--// Auto Execute Queue Helper
local function tryQueueAutoExecute()
	if not CONFIG.AUTO_EXECUTE_ENABLED or autoExecQueued then return false end
	local queueFn = (type(queue_on_teleport) == "function" and queue_on_teleport)
		or (type(queueonteleport) == "function" and queueonteleport)
		or (syn and type(syn.queue_on_teleport) == "function" and syn.queue_on_teleport)
	if not queueFn then
		return false
	end

	local payload = [[
if not getgenv().RYU_AUTO_EXEC_LOADED then
	getgenv().RYU_AUTO_EXEC_LOADED = true
	task.delay(1, function()
		getgenv().RYU_AUTO_EXEC_LOADED = nil
	end)
end
]]

	local ok = pcall(queueFn, payload)
	if ok then
		autoExecQueued = true
		return true
	end
	return false
end

--// Fake Username & Overhead / Display Name Sync
local function applyNameOverrides(char)
	local targetChar = char or player.Character
	local hasFake = (CONFIG.FAKE_USERNAME ~= nil and CONFIG.FAKE_USERNAME ~= "")
	local displayOverride = hasFake and CONFIG.FAKE_USERNAME or player.DisplayName

	if hasFake then
		pcall(function()
			player.DisplayName = CONFIG.FAKE_USERNAME
		end)
	end

	if targetChar then
		local hum = targetChar:FindFirstChildOfClass("Humanoid")
		if hum then
			if CONFIG.HIDE_NAME_ENABLED then
				hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
				hum.DisplayName = ""
			else
				hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.Viewer
				hum.DisplayName = displayOverride
			end
		end

		local head = targetChar:FindFirstChild("Head")
		for _, container in ipairs({ head, targetChar }) do
			if container then
				for _, desc in ipairs(container:GetDescendants()) do
					if desc:IsA("TextLabel") or desc:IsA("TextBox") then
						local nLower = string.lower(desc.Name)
						local parentGui = desc:FindFirstAncestorOfClass("BillboardGui") or desc:FindFirstAncestorOfClass("SurfaceGui")
						if parentGui or string.find(nLower, "name", 1, true) or string.find(nLower, "title", 1, true) then
							if CONFIG.HIDE_NAME_ENABLED then
								desc.Visible = false
							elseif hasFake then
								desc.Visible = true
								desc.Text = CONFIG.FAKE_USERNAME
							end
						end
					end
				end
			end
		end
	end
end

local function watchCharacterForNameSync(char)
	if nameOverrideConn then
		nameOverrideConn:Disconnect()
		nameOverrideConn = nil
	end
	if not char then return end
	applyNameOverrides(char)
	nameOverrideConn = char.DescendantAdded:Connect(function(desc)
		if (CONFIG.FAKE_USERNAME ~= "" or CONFIG.HIDE_NAME_ENABLED) and (desc:IsA("TextLabel") or desc:IsA("BillboardGui")) then
			task.defer(function()
				applyNameOverrides(char)
			end)
		end
	end)
end

--// Copy Another Server Player's Character
local function captureOriginalDescription(hum)
	if not hum or originalDescriptionCache then return end
	pcall(function()
		originalDescriptionCache = hum:GetAppliedDescription()
	end)
end

local function applyCharacterFromUserId(targetUserId, labelText, sourcePlayer)
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	if not (char and hum and targetUserId) then
		pushLog("Copy character failed: character not ready")
		return false
	end

	captureOriginalDescription(hum)

	local desc = nil
	local gotDesc = pcall(function()
		desc = Players:GetHumanoidDescriptionFromUserId(tonumber(targetUserId))
	end)

	local applied = false
	if gotDesc and desc then
		applied = pcall(function()
			hum:ApplyDescription(desc)
		end)
	end

	if not applied and sourcePlayer and sourcePlayer.Character then
		local srcChar = sourcePlayer.Character
		pcall(function()
			for _, item in ipairs(char:GetChildren()) do
				if item:IsA("Accessory") or item:IsA("Shirt") or item:IsA("Pants") or item:IsA("CharacterMesh") or item:IsA("BodyColors") then
					item:Destroy()
				end
			end
			for _, item in ipairs(srcChar:GetChildren()) do
				if item:IsA("Accessory") or item:IsA("Shirt") or item:IsA("Pants") or item:IsA("CharacterMesh") or item:IsA("BodyColors") then
					local clone = item:Clone()
					clone.Parent = char
				end
			end
			applied = true
		end)
	end

	if applied then
		copiedTargetUserId = targetUserId
		copiedTargetPlayer = sourcePlayer
		task.defer(function()
			watchCharacterForNameSync(char)
		end)
		pushLog("Copied character: " .. (labelText or tostring(targetUserId)))
		return true
	else
		pushLog("Copy character blocked by game rig")
		return false
	end
end

local function restoreOriginalCharacter()
	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	copiedTargetUserId = nil
	copiedTargetPlayer = nil
	if char and hum and originalDescriptionCache then
		local ok = pcall(function()
			hum:ApplyDescription(originalDescriptionCache)
		end)
		if not ok then
			pcall(function()
				player:LoadCharacter()
			end)
		else
			task.defer(function()
				watchCharacterForNameSync(char)
			end)
		end
		pushLog("Restored original character")
	end
end

local function getSelectedNpcSpot()
	return CONFIG.NPC_FARM_SPOTS[selectedNpcIndex] or CONFIG.NPC_FARM_SPOTS[1]
end

local function getSelectedStatOption()
	return CONFIG.STAT_OPTIONS[selectedStatIndex] or CONFIG.STAT_OPTIONS[1]
end

local function teleportOnceToPosition(pos)
	local char = player.Character
	if char and pos then
		char:PivotTo(CFrame.new(pos))
		lastGrindPosition = pos
	end
end

local function equipTrainingToolForCategory(category)
	if category == "FS" then
		equipToolByName(CONFIG.FS_TOOL_NAME)
	elseif category == "PSY" then
		equipToolByName(CONFIG.PSY_TOOL_NAME)
	end
end

local function applySelectedStat(shouldTeleport)
	local opt = getSelectedStatOption()
	if not opt then return end
	if shouldTeleport then
		teleportOnceToPosition(opt.Position)
	end
	equipTrainingToolForCategory(opt.Category)
	recordGrindState(shouldTeleport and opt.Position or lastGrindPosition, opt.Name, nil)
end

local function hookCharacterDeath(char)
	if not char then return end
	local hum = char:WaitForChild("Humanoid", 6)
	local hrp = char:WaitForChild("HumanoidRootPart", 6)
	if not hum then return end

	char.ChildAdded:Connect(function(child)
		if child:IsA("Tool") then
			lastGrindToolName = child.Name
		end
	end)

	hum.Died:Connect(function()
		local currentEquipped = getCurrentlyEquippedToolName()
		if currentEquipped and currentEquipped ~= "" then
			lastGrindToolName = currentEquipped
		end

		local deathPos = (hrp and hrp.Position) or lastGrindPosition
		local label = lastGrindLabel or "Last Spot"

		if npcFarmEnabled then
			local spot = getSelectedNpcSpot()
			deathPos = deathPos or (spot.Position + CONFIG.SPOT_OFFSET)
			label = spot.Name
		elseif statFarmEnabled then
			local opt = getSelectedStatOption()
			deathPos = deathPos or opt.Position
			label = opt.SpotName
			if not lastGrindToolName then
				if opt.Category == "FS" then
					lastGrindToolName = CONFIG.FS_TOOL_NAME
				elseif opt.Category == "PSY" then
					lastGrindToolName = CONFIG.PSY_TOOL_NAME
				end
			end
		end

		if CONFIG.RETURN_ON_RESPAWN and deathPos then
			pendingRespawnReturn = {
				Position = deathPos,
				ToolName = lastGrindToolName,
				Label = label,
			}
			pushLog("Saved respawn return -> " .. label .. (lastGrindToolName and (" [" .. lastGrindToolName .. "]") or ""))
		end

		if CONFIG.AUTO_RESPAWN then
			task.delay(0.25, function()
				if CONFIG.AUTO_RESPAWN then
					pcall(function()
						player:LoadCharacter()
					end)
				end
			end)
		end
	end)
end

player.CharacterAdded:Connect(function(char)
	cachedTargetModel = nil
	cachedTargetPart = nil
	lastNpcScanTime = 0
	originalDescriptionCache = nil

	local hum = char:WaitForChild("Humanoid", 8)
	local hrp = char:WaitForChild("HumanoidRootPart", 8)
	if hum then
		captureOriginalDescription(hum)
	end

	task.defer(function()
		watchCharacterForNameSync(char)
	end)
	hookCharacterDeath(char)

	if CONFIG.RETURN_ON_RESPAWN and pendingRespawnReturn and hrp then
		local info = pendingRespawnReturn
		pendingRespawnReturn = nil
		task.spawn(function()
			task.wait(0.25)
			if char.Parent and info.Position then
				char:PivotTo(CFrame.new(info.Position))
				lastGrindPosition = info.Position
			end
			if info.ToolName and info.ToolName ~= "" then
				player:WaitForChild("Backpack", 5)
				task.wait(0.15)
				equipToolByName(info.ToolName)
			elseif statFarmEnabled then
				local opt = getSelectedStatOption()
				equipTrainingToolForCategory(opt.Category)
			end
			pushLog("Respawned at " .. (info.Label or "last spot") .. (info.ToolName and (" + equipped " .. info.ToolName) or ""))
		end)
	else
		pendingRespawnReturn = nil
	end

	if copiedTargetUserId then
		task.defer(function()
			applyCharacterFromUserId(copiedTargetUserId, "UserId " .. tostring(copiedTargetUserId), copiedTargetPlayer)
		end)
	end
end)

if player.Character then
	local initHum = player.Character:FindFirstChildOfClass("Humanoid")
	if initHum then
		captureOriginalDescription(initHum)
	end
	task.defer(function()
		watchCharacterForNameSync(player.Character)
	end)
	task.defer(hookCharacterDeath, player.Character)
end

player.Idled:Connect(function()
	if CONFIG.ANTI_AFK_ENABLED then
		VirtualUser:CaptureController()
		VirtualUser:ClickButton2(Vector2.new())
	end
end)

--// UI Setup
local playerGui = player:WaitForChild("PlayerGui")
local gui = makeInstance("ScreenGui", {
	Name = "RYUHubUI",
	ResetOnSpawn = false,
	IgnoreGuiInset = true,
}, playerGui)

local fpsLbl = makeInstance("TextLabel", {
	Name = "FPSOverlay",
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -14, 0, 14),
	Size = UDim2.fromOffset(96, 24),
	BackgroundColor3 = C.bg,
	Text = "FPS: 60",
	TextColor3 = Color3.fromRGB(130, 240, 165),
	TextSize = 11,
	Font = Enum.Font.GothamBold,
	Visible = CONFIG.SHOW_FPS_ENABLED,
	ZIndex = 300,
}, gui)
sphere(fpsLbl)
border(fpsLbl)

-- Minimized Bubble with "RYU" label + decal background
local bubbleSize = CONFIG.MINIMIZED_BUBBLE_SIZE
local ryuIcon = makeInstance("TextButton", {
	Name = "RYUIcon",
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromOffset(58, 98),
	Size = UDim2.fromOffset(bubbleSize, bubbleSize),
	BackgroundColor3 = C.bg,
	AutoButtonColor = false,
	ClipsDescendants = true,
	Text = "RYU",
	TextColor3 = C.text,
	TextStrokeColor3 = Color3.new(0, 0, 0),
	TextStrokeTransparency = 0.05,
	TextSize = 13,
	Font = Enum.Font.GothamBlack,
	Visible = false,
	ZIndex = 400,
}, gui)
sphere(ryuIcon)
border(ryuIcon, C.accent, 2, 0.05)

if CONFIG.MINIMIZED_LOGO_IMAGE ~= "" then
	local logoBg = makeInstance("ImageLabel", {
		Size = UDim2.fromScale(1, 1),
		BackgroundTransparency = 1,
		Image = CONFIG.MINIMIZED_LOGO_IMAGE,
		ImageTransparency = 0.12,
		ScaleType = Enum.ScaleType.Crop,
		ZIndex = 398,
	}, ryuIcon)
	sphere(logoBg)

	local logoTint = makeInstance("Frame", {
		Size = UDim2.fromScale(1, 1),
		BackgroundColor3 = Color3.fromRGB(18, 8, 10),
		BackgroundTransparency = 0.42,
		BorderSizePixel = 0,
		ZIndex = 399,
	}, logoBg)
	sphere(logoTint)
end

-- Main Window (Centered on Screen on Script Execution)
local win = makeInstance("Frame", {
	Name = "MainWindow",
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.5, 0.5),
	Size = UDim2.fromOffset(CONFIG.DEFAULT_W, CONFIG.DEFAULT_H),
	BackgroundColor3 = C.bg,
	BorderSizePixel = 0,
	Active = true,
	ClipsDescendants = true,
}, gui)
round(win, 22)
border(win, C.accentSoft, 1.3, 0.25)

if CONFIG.BACKGROUND_IMAGE ~= "" then
	local bgImg = makeInstance("ImageLabel", {
		Name = "UIBackgroundImage",
		Size = UDim2.fromScale(1, 1),
		BackgroundTransparency = 1,
		Image = CONFIG.BACKGROUND_IMAGE,
		ImageTransparency = 0.14,
		ScaleType = Enum.ScaleType.Crop,
		ZIndex = 0,
	}, win)

	makeInstance("Frame", {
		Name = "BackgroundTint",
		Size = UDim2.fromScale(1, 1),
		BackgroundColor3 = Color3.fromRGB(10, 11, 15),
		BackgroundTransparency = 0.62,
		BorderSizePixel = 0,
		ZIndex = 1,
	}, bgImg)
end

-- Top Header Bar with (—), (■), and (X)
local topBar = makeInstance("Frame", {
	Size = UDim2.new(1, 0, 0, 42),
	BackgroundColor3 = C.header,
	BackgroundTransparency = CONFIG.BACKGROUND_IMAGE ~= "" and 0.22 or 0,
	BorderSizePixel = 0,
	ZIndex = 10,
}, win)
round(topBar, 22)
border(topBar, C.stroke, 1, 0.55)

makeInstance("TextLabel", {
	Position = UDim2.fromOffset(16, 0),
	Size = UDim2.new(1, -130, 1, 0),
	BackgroundTransparency = 1,
	RichText = true,
	Text = string.format("<font color='#e43e4a'><b>%s</b></font>  <font color='#c5c9dc'>%s</font>", CONFIG.TITLE, CONFIG.SUBTITLE),
	TextColor3 = C.text,
	TextSize = 13,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextTruncate = Enum.TextTruncate.AtEnd,
	ZIndex = 11,
}, topBar)

local minBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0.5),
	Position = UDim2.new(1, -74, 0.5, 0),
	Size = UDim2.fromOffset(24, 24),
	BackgroundColor3 = C.card,
	AutoButtonColor = false,
	Text = "—",
	TextColor3 = C.text,
	TextSize = 12,
	Font = Enum.Font.GothamBold,
	ZIndex = 11,
}, topBar)
sphere(minBtn)
border(minBtn)

local sizeToggleBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0.5),
	Position = UDim2.new(1, -44, 0.5, 0),
	Size = UDim2.fromOffset(24, 24),
	BackgroundColor3 = C.card,
	AutoButtonColor = false,
	Text = "■",
	TextColor3 = C.text,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
	ZIndex = 11,
}, topBar)
sphere(sizeToggleBtn)
border(sizeToggleBtn)

local closeBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0.5),
	Position = UDim2.new(1, -14, 0.5, 0),
	Size = UDim2.fromOffset(24, 24),
	BackgroundColor3 = C.card,
	AutoButtonColor = false,
	Text = "X",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
	ZIndex = 11,
}, topBar)
sphere(closeBtn)
border(closeBtn)

applyButtonHover(minBtn)
applyButtonHover(sizeToggleBtn)
applyButtonHover(closeBtn)

-- Bottom-right Resize Handle
local resizeHandle = makeInstance("TextButton", {
	Name = "ResizeHandle",
	AnchorPoint = Vector2.new(1, 1),
	Position = UDim2.new(1, -6, 1, -6),
	Size = UDim2.fromOffset(20, 20),
	BackgroundColor3 = C.card,
	AutoButtonColor = false,
	Text = "◢",
	TextColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
	ZIndex = 25,
}, win)
sphere(resizeHandle)
border(resizeHandle)

local function clampWindowSize(w, h)
	local vp = (workspace.CurrentCamera and workspace.CurrentCamera.ViewportSize) or Vector2.new(1280, 720)
	local maxW = math.max(CONFIG.MIN_W, vp.X - 24)
	local maxH = math.max(CONFIG.MIN_H, vp.Y - 24)
	return UDim2.fromOffset(
		math.clamp(w, CONFIG.MIN_W, maxW),
		math.clamp(h, CONFIG.MIN_H, maxH)
	)
end

local function getTargetWindowSize()
	return isSmallSize
		and clampWindowSize(CONFIG.SMALL_W, CONFIG.SMALL_H)
		or clampWindowSize(CONFIG.DEFAULT_W, CONFIG.DEFAULT_H)
end

local function minimizeWindowSmooth()
	if isAnimatingWindow or not win.Visible then return end
	isAnimatingWindow = true
	win.AnchorPoint = Vector2.new(0, 0)
	local targetPos = UDim2.fromOffset(
		ryuIcon.Position.X.Offset - (bubbleSize * 0.5),
		ryuIcon.Position.Y.Offset - (bubbleSize * 0.5)
	)
	local tSize = tween(win, TWEEN_WINDOW, { Size = UDim2.fromOffset(bubbleSize, bubbleSize) })
	tween(win, TWEEN_WINDOW, { Position = targetPos })
	tSize.Completed:Once(function()
		win.Visible = false
		ryuIcon.Size = UDim2.fromOffset(bubbleSize * 0.65, bubbleSize * 0.65)
		ryuIcon.Visible = true
		tween(ryuIcon, TWEEN_MED, { Size = UDim2.fromOffset(bubbleSize, bubbleSize) })
		isAnimatingWindow = false
	end)
end

local function openWindowSmooth()
	if isAnimatingWindow or win.Visible then return end
	isAnimatingWindow = true
	local finalSize = getTargetWindowSize()
	ryuIcon.Visible = false
	win.AnchorPoint = Vector2.new(0.5, 0.5)
	win.Position = UDim2.fromScale(0.5, 0.5)
	win.Size = UDim2.fromOffset(bubbleSize, bubbleSize)
	win.Visible = true

	local tOpen = tween(win, TWEEN_WINDOW, {
		Size = finalSize,
		Position = UDim2.fromScale(0.5, 0.5),
	})
	tOpen.Completed:Once(function()
		isAnimatingWindow = false
	end)
end

do
	local draggingWin, resizingWin = false, false
	local startM, startP, startS = nil, nil, nil

	topBar.InputBegan:Connect(function(input)
		if isAnimatingWindow then return end
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			if input.Position.X >= minBtn.AbsolutePosition.X - 4 then return end
			draggingWin = true
			startM = input.Position
			startP = win.Position
		end
	end)

	resizeHandle.InputBegan:Connect(function(input)
		if isAnimatingWindow then return end
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			resizingWin = true
			startM = input.Position
			startS = win.Size
		end
	end)

	UserInputService.InputChanged:Connect(function(input)
		if input.UserInputType ~= Enum.UserInputType.MouseMovement and input.UserInputType ~= Enum.UserInputType.Touch then
			return
		end
		if draggingWin and startM and startP then
			local delta = input.Position - startM
			win.Position = UDim2.new(
				startP.X.Scale,
				startP.X.Offset + delta.X,
				startP.Y.Scale,
				startP.Y.Offset + delta.Y
			)
		elseif resizingWin and startM and startS then
			local delta = input.Position - startM
			win.Size = clampWindowSize(startS.X.Offset + delta.X, startS.Y.Offset + delta.Y)
		end
	end)

	UserInputService.InputEnded:Connect(function(input)
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			draggingWin = false
			resizingWin = false
		end
	end)

	local draggingIcon, iconMoved, iconStartM, iconStartP = false, false, nil, nil
	ryuIcon.InputBegan:Connect(function(input)
		if isAnimatingWindow then return end
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			draggingIcon = true
			iconMoved = false
			iconStartM = input.Position
			iconStartP = ryuIcon.Position
		end
	end)
	UserInputService.InputChanged:Connect(function(input)
		if draggingIcon and iconStartM and iconStartP then
			if input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch then
				local delta = input.Position - iconStartM
				if delta.Magnitude >= 5 then iconMoved = true end
				ryuIcon.Position = UDim2.fromOffset(iconStartP.X.Offset + delta.X, iconStartP.Y.Offset + delta.Y)
			end
		end
	end)
	UserInputService.InputEnded:Connect(function(input)
		if draggingIcon and (input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch) then
			draggingIcon = false
			if not iconMoved then
				openWindowSmooth()
			end
		end
	end)
end

minBtn.MouseButton1Click:Connect(minimizeWindowSmooth)

sizeToggleBtn.MouseButton1Click:Connect(function()
	if isAnimatingWindow then return end
	isSmallSize = not isSmallSize
	tween(win, TWEEN_MED, { Size = getTargetWindowSize() })
	sizeToggleBtn.Text = isSmallSize and "❐" or "■"
end)

closeBtn.MouseButton1Click:Connect(function()
	gui:Destroy()
end)

-- Scrollable Left Sidebar
local sidebar = makeInstance("ScrollingFrame", {
	Name = "Sidebar",
	Position = UDim2.fromOffset(8, 48),
	Size = UDim2.new(0, 152, 1, -56),
	BackgroundColor3 = C.sidebar,
	BackgroundTransparency = CONFIG.BACKGROUND_IMAGE ~= "" and 0.30 or 0,
	BorderSizePixel = 0,
	ScrollingEnabled = true,
	Active = true,
	ElasticBehavior = Enum.ElasticBehavior.WhenScrollable,
	ScrollBarThickness = 3,
	ScrollBarImageColor3 = C.accent,
	CanvasSize = UDim2.fromOffset(0, 0),
	AutomaticCanvasSize = Enum.AutomaticSize.Y,
	ZIndex = 5,
}, win)
round(sidebar, 18)
border(sidebar, C.stroke, 1, 0.55)

makeInstance("UIListLayout", {
	Padding = UDim.new(0, 5),
	SortOrder = Enum.SortOrder.LayoutOrder,
}, sidebar)

makeInstance("UIPadding", {
	PaddingTop = UDim.new(0, 8),
	PaddingLeft = UDim.new(0, 7),
	PaddingRight = UDim.new(0, 7),
	PaddingBottom = UDim.new(0, 14),
}, sidebar)

-- Right Content Area
local rightPane = makeInstance("Frame", {
	Name = "RightPane",
	Position = UDim2.fromOffset(168, 50),
	Size = UDim2.new(1, -178, 1, -58),
	BackgroundTransparency = 1,
	ZIndex = 5,
}, win)

local pageTitleLbl = makeInstance("TextLabel", {
	Size = UDim2.new(1, 0, 0, 24),
	BackgroundTransparency = 1,
	Text = "Home",
	TextColor3 = C.text,
	TextSize = 18,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
}, rightPane)

local pageSubtitleLbl = makeInstance("TextLabel", {
	Position = UDim2.fromOffset(0, 22),
	Size = UDim2.new(1, 0, 0, 15),
	BackgroundTransparency = 1,
	Text = "Session & respawn controls",
	TextColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.Gotham,
	TextXAlignment = Enum.TextXAlignment.Left,
}, rightPane)

local pageBody = makeInstance("Frame", {
	Position = UDim2.fromOffset(0, 42),
	Size = UDim2.new(1, 0, 1, -42),
	BackgroundTransparency = 1,
}, rightPane)

local NAV_ITEMS = {
	{ Key = "Home",            Label = "Home",            Sub = "Session & respawn controls" },
	{ Key = "Main",            Label = "Main",            Sub = "Training tools, respawn & quick spot TP" },
	{ Key = "Location",        Label = "Location",        Sub = "All special & stat farming spots" },
	{ Key = "Auto Farm NPC",   Label = "Auto Farm NPC",   Sub = "Auto Bring NPC + Sphere Punch • Free movement" },
	{ Key = "Auto Farm Stats", Label = "Auto Farm Stats", Sub = "Stat gain estimator (FS/BT/PSY) & Token estimator" },
	{ Key = "Wiki",            Label = "Wiki",            Sub = "Coordinates & training reference" },
	{ Key = "Logs",            Label = "Logs",            Sub = "Recent actions, newest first" },
	{ Key = "Settings",        Label = "Settings",        Sub = "Fake name, copy player & UI settings" },
}

local pages = {}
local navRows = {}
local navBars = {}
local activePageKey = "Home"

local function switchPage(key)
	activePageKey = key
	for k, page in pairs(pages) do
		page.Visible = (k == key)
	end
	for k, row in pairs(navRows) do
		local active = (k == key)
		tween(row, TWEEN_FAST, { BackgroundColor3 = active and C.navActive or C.navIdle })
		navBars[k].Visible = active
	end
	pageTitleLbl.Text = key
	for _, item in ipairs(NAV_ITEMS) do
		if item.Key == key then
			pageSubtitleLbl.Text = item.Sub
			break
		end
	end
end

for idx, item in ipairs(NAV_ITEMS) do
	local navBtn = makeInstance("TextButton", {
		LayoutOrder = idx,
		Size = UDim2.new(1, 0, 0, 32),
		BackgroundColor3 = (idx == 1) and C.navActive or C.navIdle,
		AutoButtonColor = false,
		Text = "     " .. item.Label,
		TextColor3 = C.text,
		TextSize = 11,
		Font = Enum.Font.GothamBold,
		TextXAlignment = Enum.TextXAlignment.Left,
		ZIndex = 6,
	}, sidebar)
	sphere(navBtn)

	local bar = makeInstance("Frame", {
		Position = UDim2.fromOffset(7, 7),
		Size = UDim2.fromOffset(4, 18),
		BackgroundColor3 = C.accent,
		BorderSizePixel = 0,
		Visible = (idx == 1),
		ZIndex = 7,
	}, navBtn)
	sphere(bar)

	navRows[item.Key] = navBtn
	navBars[item.Key] = bar
	pages[item.Key] = makeScrollList(pageBody, idx == 1)

	navBtn.MouseEnter:Connect(function()
		if activePageKey ~= item.Key then
			tween(navBtn, TWEEN_FAST, { BackgroundColor3 = C.btnIdle })
		end
	end)
	navBtn.MouseLeave:Connect(function()
		tween(navBtn, TWEEN_FAST, { BackgroundColor3 = (activePageKey == item.Key) and C.navActive or C.navIdle })
	end)

	navBtn.MouseButton1Click:Connect(function()
		switchPage(item.Key)
	end)
end

--// Shared Auto Execute Setter
local autoExecSetters = {}
local function setAutoExecuteState(val, fromSync)
	CONFIG.AUTO_EXECUTE_ENABLED = val == true
	autoExecQueued = false
	if CONFIG.AUTO_EXECUTE_ENABLED then
		local queued = tryQueueAutoExecute()
		pushLog(queued and "Auto Execute: ON (queue hooked)" or "Auto Execute: ON")
	else
		pushLog("Auto Execute: OFF")
	end
	if not fromSync then
		for _, fn in ipairs(autoExecSetters) do
			fn(CONFIG.AUTO_EXECUTE_ENABLED, true)
		end
	end
end

--// 1. HOME PAGE
local homePage = pages["Home"]

local setRespawnToggle, setReturnToggle = nil, nil
_, setRespawnToggle = makeToggleRow(
	homePage,
	1,
	"↻",
	"Auto Respawn",
	"Automatically respawns your character after death.",
	CONFIG.AUTO_RESPAWN,
	function(val)
		CONFIG.AUTO_RESPAWN = val
		if setRespawnToggle then setRespawnToggle(val, true) end
		pushLog("Auto Respawn: " .. (val and "ON" or "OFF"))
	end
)

_, setReturnToggle = makeToggleRow(
	homePage,
	2,
	"↩",
	"Return & Re-Equip on Respawn",
	"Teleports back to your last spot and re-equips your grinding tool after death.",
	CONFIG.RETURN_ON_RESPAWN,
	function(val)
		CONFIG.RETURN_ON_RESPAWN = val
		if setReturnToggle then setReturnToggle(val, true) end
		pushLog("Return & Re-Equip on Respawn: " .. (val and "ON" or "OFF"))
	end
)

local _, setHomeAutoExec = makeToggleRow(
	homePage,
	3,
	"⚡",
	"Auto Execute",
	"Queues auto-execution support across teleports when supported by your executor.",
	CONFIG.AUTO_EXECUTE_ENABLED,
	function(val)
		setAutoExecuteState(val, false)
	end
)
table.insert(autoExecSetters, setHomeAutoExec)

--// 2. MAIN PAGE
local mainPage = pages["Main"]

makeToggleRow(
	mainPage,
	1,
	"↻",
	"Auto Respawn",
	"Automatically respawns your character after death.",
	CONFIG.AUTO_RESPAWN,
	function(val)
		CONFIG.AUTO_RESPAWN = val
		if setRespawnToggle then setRespawnToggle(val, true) end
		pushLog("Auto Respawn: " .. (val and "ON" or "OFF"))
	end
)

makeToggleRow(
	mainPage,
	2,
	"↩",
	"Return & Re-Equip on Respawn",
	"Teleports back to your last spot and re-equips your grinding tool after death.",
	CONFIG.RETURN_ON_RESPAWN,
	function(val)
		CONFIG.RETURN_ON_RESPAWN = val
		if setReturnToggle then setReturnToggle(val, true) end
		pushLog("Return & Re-Equip on Respawn: " .. (val and "ON" or "OFF"))
	end
)

local _, setMainAutoExec = makeToggleRow(
	mainPage,
	3,
	"⚡",
	"Auto Execute",
	"Queues auto-execution support across teleports when supported by your executor.",
	CONFIG.AUTO_EXECUTE_ENABLED,
	function(val)
		setAutoExecuteState(val, false)
	end
)
table.insert(autoExecSetters, setMainAutoExec)

makeActionRow(
	mainPage,
	4,
	"✦",
	"Equip Fist Training",
	"Equips " .. CONFIG.FS_TOOL_NAME .. " from your backpack.",
	"Equip",
	function()
		if equipToolByName(CONFIG.FS_TOOL_NAME) then
			recordGrindState(nil, nil, CONFIG.FS_TOOL_NAME)
			pushLog("Equipped " .. CONFIG.FS_TOOL_NAME)
		else
			pushLog(CONFIG.FS_TOOL_NAME .. " not found in Backpack")
		end
	end
)

makeActionRow(
	mainPage,
	5,
	"◈",
	"Equip Meditate",
	"Equips " .. CONFIG.PSY_TOOL_NAME .. " for Psychic training.",
	"Equip",
	function()
		if equipToolByName(CONFIG.PSY_TOOL_NAME) then
			recordGrindState(nil, nil, CONFIG.PSY_TOOL_NAME)
			pushLog("Equipped " .. CONFIG.PSY_TOOL_NAME)
		else
			pushLog(CONFIG.PSY_TOOL_NAME .. " not found in Backpack")
		end
	end
)

makeActionRow(
	mainPage,
	6,
	"⌖",
	"Re-TP Active Spot",
	"Teleports once to your currently selected Stat or NPC spot.",
	"TP Now",
	function()
		if npcFarmEnabled then
			local spot = getSelectedNpcSpot()
			local pos = spot.Position + CONFIG.SPOT_OFFSET
			teleportOnceToPosition(pos)
			recordGrindState(pos, spot.Name, nil)
			pushLog("Re-TP to NPC spot: " .. spot.Name)
		else
			local opt = getSelectedStatOption()
			teleportOnceToPosition(opt.Position)
			recordGrindState(opt.Position, opt.SpotName, nil)
			pushLog("Re-TP to stat spot: " .. opt.SpotName)
		end
	end
)

--// 3. LOCATION PAGE
local locationPage = pages["Location"]

for idx, spot in ipairs(CONFIG.ALL_LOCATIONS) do
	local row = makeInstance("Frame", {
		LayoutOrder = idx,
		Size = UDim2.new(1, 0, 0, 52),
		BackgroundColor3 = C.card,
		BackgroundTransparency = 0.08,
		BorderSizePixel = 0,
	}, locationPage)
	round(row, 16)
	border(row)
	makeBadge(row, spot.Group, C.text)

	makeInstance("TextLabel", {
		Position = UDim2.fromOffset(52, 8),
		Size = UDim2.new(1, -148, 0, 18),
		BackgroundTransparency = 1,
		Text = spot.Name,
		TextColor3 = C.text,
		TextSize = 13,
		Font = Enum.Font.GothamBold,
		TextXAlignment = Enum.TextXAlignment.Left,
	}, row)

	makeInstance("TextLabel", {
		Position = UDim2.fromOffset(52, 26),
		Size = UDim2.new(1, -148, 0, 16),
		BackgroundTransparency = 1,
		Text = string.format("[%s] %d, %d, %d", spot.Group, spot.CFrame.X, spot.CFrame.Y, spot.CFrame.Z),
		TextColor3 = C.sub,
		TextSize = 10,
		Font = Enum.Font.Gotham,
		TextXAlignment = Enum.TextXAlignment.Left,
	}, row)

	local tpBtn = makeInstance("TextButton", {
		AnchorPoint = Vector2.new(1, 0.5),
		Position = UDim2.new(1, -12, 0.5, 0),
		Size = UDim2.fromOffset(78, 28),
		BackgroundColor3 = C.btnIdle,
		AutoButtonColor = false,
		Text = "Teleport",
		TextColor3 = C.text,
		TextSize = 11,
		Font = Enum.Font.GothamBold,
	}, row)
	sphere(tpBtn)
	border(tpBtn)
	applyButtonHover(tpBtn)

	tpBtn.MouseButton1Click:Connect(function()
		local char = player.Character
		if char then
			char:PivotTo(spot.CFrame)
			recordGrindState(spot.CFrame.Position, spot.Name, nil)
			pushLog("Teleported to " .. spot.Name)
		end
	end)
end

--// 4. AUTO FARM NPC PAGE
local farmPage = pages["Auto Farm NPC"]

local npcStatusRow = makeInstance("Frame", {
	LayoutOrder = 1,
	Size = UDim2.new(1, 0, 0, 66),
	BackgroundColor3 = C.card,
	BackgroundTransparency = 0.08,
	BorderSizePixel = 0,
}, farmPage)
round(npcStatusRow, 16)
border(npcStatusRow)
makeBadge(npcStatusRow, "⚔", C.accent)

makeInstance("TextLabel", {
	Position = UDim2.fromOffset(52, 10),
	Size = UDim2.new(1, -120, 0, 18),
	BackgroundTransparency = 1,
	Text = "Auto Farm NPC",
	TextColor3 = C.text,
	TextSize = 13,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
}, npcStatusRow)

local npcTargetStatus = makeInstance("TextLabel", {
	Position = UDim2.fromOffset(52, 29),
	Size = UDim2.new(1, -120, 0, 26),
	BackgroundTransparency = 1,
	Text = "Target: " .. getSelectedNpcSpot().Name .. " (Idle)",
	TextColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.Gotham,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextWrapped = true,
}, npcStatusRow)

local npcFarmToggleBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0.5),
	Position = UDim2.new(1, -12, 0.5, 0),
	Size = UDim2.fromOffset(56, 28),
	BackgroundColor3 = C.btnIdle,
	AutoButtonColor = false,
	Text = "OFF",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
}, npcStatusRow)
sphere(npcFarmToggleBtn)
border(npcFarmToggleBtn)

makeSearchDropdownRow(
	farmPage,
	2,
	"◎",
	"NPC Spot",
	"Teleports to spot once; never locks or interferes with movement.",
	function() return CONFIG.NPC_FARM_SPOTS end,
	selectedNpcIndex,
	function(idx, spot)
		selectedNpcIndex = idx
		cachedTargetModel = nil
		cachedTargetPart = nil
		lastNpcScanTime = 0
		npcTargetStatus.Text = "Target: " .. spot.Name .. (npcFarmEnabled and " (Scanning)" or " (Idle)")
		if npcFarmEnabled then
			local pos = spot.Position + CONFIG.SPOT_OFFSET
			teleportOnceToPosition(pos)
			recordGrindState(pos, spot.Name, nil)
		end
		pushLog("NPC Spot -> " .. spot.Name)
	end
)

makeToggleRow(
	farmPage,
	3,
	"🧲",
	"Auto Bring NPC",
	"Pulls nearby living NPCs right in front of you without locking your movement.",
	bringNpcActive,
	function(val)
		bringNpcActive = val
		lastCacheRebuildTime = 0
		pushLog("Auto Bring NPC: " .. (val and "ON" or "OFF"))
	end
)

makeToggleRow(
	farmPage,
	4,
	"🎯",
	"Bring Only Selected NPC",
	"ON: pulls NPCs matching selected spot name • OFF: pulls any living NPC in range.",
	bringOnlySelected,
	function(val)
		bringOnlySelected = val
		pushLog("Bring Only Selected NPC: " .. (val and "ON" or "OFF"))
	end
)

makeToggleRow(
	farmPage,
	5,
	"✦",
	"Sphere Punch",
	"Automatically fires Skill_SpherePunch whenever you are near a living NPC.",
	spherePunchActive,
	function(val)
		spherePunchActive = val
		pushLog("Sphere Punch: " .. (val and "ON" or "OFF"))
	end
)

npcFarmToggleBtn.MouseButton1Click:Connect(function()
	npcFarmEnabled = not npcFarmEnabled
	npcFarmToggleBtn.Text = npcFarmEnabled and "ON" or "OFF"
	tween(npcFarmToggleBtn, TWEEN_FAST, { BackgroundColor3 = npcFarmEnabled and C.pillOn or C.btnIdle })
	pushLog("Auto Farm NPC: " .. (npcFarmEnabled and "ON" or "OFF"))

	if npcFarmEnabled then
		cachedTargetModel = nil
		cachedTargetPart = nil
		lastNpcScanTime = 0
		lastCacheRebuildTime = 0
		local spot = getSelectedNpcSpot()
		local pos = spot.Position + CONFIG.SPOT_OFFSET
		teleportOnceToPosition(pos)
		recordGrindState(pos, spot.Name, nil)
		npcTargetStatus.Text = "Target: " .. spot.Name .. " (Scanning)"
	else
		cachedTargetModel = nil
		cachedTargetPart = nil
		npcTargetStatus.Text = "Target: " .. getSelectedNpcSpot().Name .. " (Idle)"
	end
end)

--// 5. AUTO FARM STATS PAGE (Separated FS/BT/PSY Stat Estimator + Token Estimator)
local statsPage = pages["Auto Farm Stats"]

local statControlRow = makeInstance("Frame", {
	LayoutOrder = 1,
	Size = UDim2.new(1, 0, 0, 66),
	BackgroundColor3 = C.card,
	BackgroundTransparency = 0.08,
	BorderSizePixel = 0,
}, statsPage)
round(statControlRow, 16)
border(statControlRow)
makeBadge(statControlRow, "▲", C.accent)

makeInstance("TextLabel", {
	Position = UDim2.fromOffset(52, 10),
	Size = UDim2.new(1, -120, 0, 18),
	BackgroundTransparency = 1,
	Text = "Auto Farm Stats",
	TextColor3 = C.text,
	TextSize = 13,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
}, statControlRow)

local statStatusLbl = makeInstance("TextLabel", {
	Position = UDim2.fromOffset(52, 29),
	Size = UDim2.new(1, -120, 0, 26),
	BackgroundTransparency = 1,
	Text = getSelectedStatOption().Name .. " (OFF)",
	TextColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.Gotham,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextWrapped = true,
}, statControlRow)

local statFarmToggleBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0.5),
	Position = UDim2.new(1, -12, 0.5, 0),
	Size = UDim2.fromOffset(56, 28),
	BackgroundColor3 = C.btnIdle,
	AutoButtonColor = false,
	Text = "OFF",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
}, statControlRow)
sphere(statFarmToggleBtn)
border(statFarmToggleBtn)

makeSearchDropdownRow(
	statsPage,
	2,
	"☰",
	"Stat & Area",
	"Search & select Body Toughness, Fist Strength (FS), or Psychic (PSY).",
	function() return CONFIG.STAT_OPTIONS end,
	selectedStatIndex,
	function(idx, opt)
		selectedStatIndex = idx
		statStatusLbl.Text = opt.Name .. (statFarmEnabled and " (ON)" or " (OFF)")
		applySelectedStat(statFarmEnabled)
		pushLog("Stat Target -> " .. opt.Name)
	end
)

--// A. STAT GAIN & TIME ESTIMATOR (FS, BT, PSY, MS, JF)
local STAT_EST_MODES = {
	{ Name = "Auto-Detect Active Stat", Key = "AUTO" },
	{ Name = "FS (Fist Strength)",      Key = "FS"   },
	{ Name = "BT (Body Toughness)",     Key = "BT"   },
	{ Name = "PSY (Psychic)",           Key = "PSY"  },
	{ Name = "MS (Movement Speed)",      Key = "MS"   },
	{ Name = "JF (Jump Force)",          Key = "JF"   },
}

local initialModeIdx = 1
for i, m in ipairs(STAT_EST_MODES) do
	if m.Key == statGoalMode then
		initialModeIdx = i
		break
	end
end

makeSearchDropdownRow(
	statsPage,
	3,
	"📊",
	"Stat Estimator Target",
	"Auto-detects whichever stat is gaining per tick, or lock to FS / BT / PSY.",
	function() return STAT_EST_MODES end,
	initialModeIdx,
	function(_, item)
		if item and item.Key then
			statGoalMode = item.Key
			pushLog("Stat Estimator -> " .. item.Name)
		end
	end
)

local statEstCard = makeInstance("Frame", {
	LayoutOrder = 4,
	Size = UDim2.new(1, 0, 0, 144),
	BackgroundColor3 = C.card,
	BackgroundTransparency = 0.08,
	BorderSizePixel = 0,
}, statsPage)
round(statEstCard, 16)
border(statEstCard, C.accentSoft, 1.1, 0.3)

makeInstance("TextLabel", {
	Position = UDim2.fromOffset(14, 8),
	Size = UDim2.new(1, -28, 0, 16),
	BackgroundTransparency = 1,
	Text = "FS / BT / PSY Stat Gain Estimator (1K, 1M, 1B, 1T, 1QA, 1QI, 1SX, 1SP...)",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextTruncate = Enum.TextTruncate.AtEnd,
}, statEstCard)

local statTargetBox = makeInstance("TextBox", {
	Position = UDim2.fromOffset(14, 28),
	Size = UDim2.new(0.42, -14, 0, 26),
	BackgroundColor3 = C.cardAlt,
	Text = statGoalTargetText,
	PlaceholderText = "Goal (e.g. 1QA, 1SX)...",
	TextColor3 = C.text,
	PlaceholderColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
	ClearTextOnFocus = false,
}, statEstCard)
sphere(statTargetBox)
border(statTargetBox)

local statManualBox = makeInstance("TextBox", {
	Position = UDim2.new(0.42, 4, 0, 28),
	Size = UDim2.new(0.58, -94, 0, 26),
	BackgroundColor3 = C.cardAlt,
	Text = statManualGainText,
	PlaceholderText = "Optional gain/tick base...",
	TextColor3 = C.text,
	PlaceholderColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
	ClearTextOnFocus = false,
}, statEstCard)
sphere(statManualBox)
border(statManualBox)

local statCalcBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -14, 0, 28),
	Size = UDim2.fromOffset(72, 26),
	BackgroundColor3 = C.btnActive,
	AutoButtonColor = false,
	Text = "Calculate",
	TextColor3 = C.text,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
}, statEstCard)
sphere(statCalcBtn)
border(statCalcBtn)

local statGainInfoLbl = makeInstance("TextLabel", {
	Position = UDim2.fromOffset(14, 60),
	Size = UDim2.new(1, -28, 0, 28),
	BackgroundTransparency = 1,
	Text = "Detected Stat: -- | Gain/Tick: -- | Tick Time: --",
	TextColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.GothamMedium,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextWrapped = true,
}, statEstCard)

local statEtaLbl = makeInstance("TextLabel", {
	Position = UDim2.fromOffset(14, 92),
	Size = UDim2.new(1, -28, 0, 44),
	BackgroundTransparency = 1,
	Text = "Stat ETA: Waiting for stat gain or manual gain/tick...",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextWrapped = true,
}, statEstCard)

local function resolveActiveStatKey()
	if statGoalMode ~= "AUTO" then
		return statGoalMode
	end
	return detectedActiveStatKey or "FS"
end

local function refreshStatEstimator()
	local activeKey = resolveActiveStatKey()
	local tr = gainTrackers[activeKey]
	local currentVal = readPlayerStatValue(activeKey)
	local targetVal = parseShortNumber(statTargetBox.Text)

	local tickTime = (tr and tr.MeasuredInterval) or 1.0
	local manualGain = parseShortNumber(statManualBox.Text)
	local gainPerTick = (manualGain and manualGain > 0) and manualGain or ((tr and tr.LastGainAmount) or 0)
	local sourceTag = (manualGain and manualGain > 0) and "Manual/tick" or "Detected/tick"

	local ratePerSec = 0
	if gainPerTick > 0 and tickTime > 0 then
		ratePerSec = gainPerTick / tickTime
	end

	statGainInfoLbl.Text = string.format(
		"Stat: %s (Cur: %s) | %s: +%s | Every %s (+%s/s)",
		activeKey,
		formatShortNumber(currentVal),
		sourceTag,
		formatShortNumber(gainPerTick),
		formatInterval(tickTime),
		formatShortNumber(ratePerSec)
	)

	if not targetVal or targetVal <= 0 then
		statEtaLbl.Text = "Stat ETA: Enter a valid target goal (e.g. 100M, 1T, 1QA, 1QI, 1SX, 1SP)"
		return
	end

	local remaining = math.max(0, targetVal - currentVal)
	if remaining <= 0 then
		statEtaLbl.Text = string.format("Stat ETA: Goal (%s) Reached!", formatShortNumber(targetVal))
	elseif ratePerSec > 0 then
		local etaSec = remaining / ratePerSec
		local ticksLeft = math.ceil(remaining / gainPerTick)
		statEtaLbl.Text = string.format(
			"Stat ETA to %s (Left: %s): %s (~%s ticks)",
			formatShortNumber(targetVal),
			formatShortNumber(remaining),
			formatDuration(etaSec),
			formatShortNumber(ticksLeft)
		)
	else
		statEtaLbl.Text = "Stat ETA: Train FS / BT / PSY or enter Gain/Tick to calculate."
	end
end

statCalcBtn.MouseButton1Click:Connect(function()
	statGoalTargetText = statTargetBox.Text
	statManualGainText = statManualBox.Text
	refreshStatEstimator()
	pushLog("Stat Estimator updated (" .. resolveActiveStatKey() .. ")")
end)

statTargetBox.FocusLost:Connect(function(enter)
	statGoalTargetText = statTargetBox.Text
	refreshStatEstimator()
	if enter then pushLog("Stat Goal -> " .. tostring(statGoalTargetText)) end
end)

statManualBox.FocusLost:Connect(function(enter)
	statManualGainText = statManualBox.Text
	refreshStatEstimator()
	if enter then pushLog("Stat Manual Gain/Tick -> " .. tostring(statManualGainText)) end
end)

--// B. SEPARATE TOKEN ESTIMATOR (Tokens/min * Minutes / Hours / Days + optional Goal)
local tokenEstCard = makeInstance("Frame", {
	LayoutOrder = 5,
	Size = UDim2.new(1, 0, 0, 158),
	BackgroundColor3 = C.card,
	BackgroundTransparency = 0.08,
	BorderSizePixel = 0,
}, statsPage)
round(tokenEstCard, 16)
border(tokenEstCard, C.stroke, 1.1, 0.35)

makeInstance("TextLabel", {
	Position = UDim2.fromOffset(14, 8),
	Size = UDim2.new(1, -28, 0, 16),
	BackgroundTransparency = 1,
	Text = "Token Estimator (Tokens/Min × Minutes / Hours / Days)",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextTruncate = Enum.TextTruncate.AtEnd,
}, tokenEstCard)

local tokenRateBox = makeInstance("TextBox", {
	Position = UDim2.fromOffset(14, 28),
	Size = UDim2.new(0.5, -18, 0, 26),
	BackgroundColor3 = C.cardAlt,
	Text = tokenPerMinText,
	PlaceholderText = "Tokens/min (auto or type e.g. 500)...",
	TextColor3 = C.text,
	PlaceholderColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
	ClearTextOnFocus = false,
}, tokenEstCard)
sphere(tokenRateBox)
border(tokenRateBox)

local tokenDurBox = makeInstance("TextBox", {
	Position = UDim2.new(0.5, 4, 0, 28),
	Size = UDim2.new(0.5, -18, 0, 26),
	BackgroundColor3 = C.cardAlt,
	Text = tokenDurationText,
	PlaceholderText = "Time amount (e.g. 30, 2, 1)...",
	TextColor3 = C.text,
	PlaceholderColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
	ClearTextOnFocus = false,
}, tokenEstCard)
sphere(tokenDurBox)
border(tokenDurBox)

local DUR_UNITS = { "MIN", "HOUR", "DAY" }
local DUR_LABELS = {
	MIN  = "Unit: Minutes",
	HOUR = "Unit: Hours",
	DAY  = "Unit: Days",
}
local DUR_TO_MINUTES = {
	MIN  = 1,
	HOUR = 60,
	DAY  = 1440,
}

local tokenUnitBtn = makeInstance("TextButton", {
	Position = UDim2.fromOffset(14, 60),
	Size = UDim2.new(0.46, -16, 0, 24),
	BackgroundColor3 = C.btnIdle,
	AutoButtonColor = false,
	Text = DUR_LABELS[tokenDurationUnit] or DUR_LABELS.MIN,
	TextColor3 = C.text,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
}, tokenEstCard)
sphere(tokenUnitBtn)
border(tokenUnitBtn)
applyButtonHover(tokenUnitBtn)

local tokenGoalBox = makeInstance("TextBox", {
	Position = UDim2.new(0.46, 2, 0, 60),
	Size = UDim2.new(0.54, -92, 0, 24),
	BackgroundColor3 = C.cardAlt,
	Text = tokenGoalTargetText,
	PlaceholderText = "Optional Token Goal (e.g. 50K)...",
	TextColor3 = C.text,
	PlaceholderColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
	ClearTextOnFocus = false,
}, tokenEstCard)
sphere(tokenGoalBox)
border(tokenGoalBox)

local tokenCalcBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -14, 0, 60),
	Size = UDim2.fromOffset(72, 24),
	BackgroundColor3 = C.btnActive,
	AutoButtonColor = false,
	Text = "Calculate",
	TextColor3 = C.text,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
}, tokenEstCard)
sphere(tokenCalcBtn)
border(tokenCalcBtn)

local tokenInfoLbl = makeInstance("TextLabel", {
	Position = UDim2.fromOffset(14, 90),
	Size = UDim2.new(1, -28, 0, 20),
	BackgroundTransparency = 1,
	Text = "Tokens Cur: -- | Per Min: -- | Duration: -- mins",
	TextColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.GothamMedium,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextTruncate = Enum.TextTruncate.AtEnd,
}, tokenEstCard)

local tokenResultLbl = makeInstance("TextLabel", {
	Position = UDim2.fromOffset(14, 112),
	Size = UDim2.new(1, -28, 0, 40),
	BackgroundTransparency = 1,
	Text = "Token Output: Enter tokens/min & minutes/hours/days.",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
	TextWrapped = true,
}, tokenEstCard)

local function getEffectiveTokensPerMin()
	local typedRate = parseShortNumber(tokenRateBox.Text)
	if typedRate and typedRate > 0 then
		return typedRate, "Manual/min"
	end
	local tTr = gainTrackers["TOKENS"]
	if tTr and tTr.RatePerSec > 0 then
		return tTr.RatePerSec * 60, "Live/min"
	end
	return 0, "No rate"
end

local function refreshTokenEstimator()
	local curTokens = readPlayerStatValue("TOKENS")
	local perMin, rateSrc = getEffectiveTokensPerMin()
	local durAmount = parseShortNumber(tokenDurBox.Text)
	local multToMin = DUR_TO_MINUTES[tokenDurationUnit] or 1

	local totalMins = (durAmount and durAmount > 0) and (durAmount * multToMin) or 0
	local projectedTokens = perMin * totalMins

	tokenInfoLbl.Text = string.format(
		"Tokens: %s | Rate (%s): +%s/min | Time: %s %s (%s mins)",
		formatShortNumber(curTokens),
		rateSrc,
		formatShortNumber(perMin),
		formatShortNumber(durAmount or 0),
		string.lower(tokenDurationUnit),
		formatShortNumber(totalMins)
	)

	local goalVal = parseShortNumber(tokenGoalBox.Text)
	if goalVal and goalVal > 0 then
		local rem = math.max(0, goalVal - curTokens)
		local goalEtaStr = (rem <= 0) and "Goal Reached!"
			or ((perMin > 0) and formatDuration((rem / perMin) * 60) or "Need rate")
		tokenResultLbl.Text = string.format(
			"Earned in %s %s: +%s Tokens | Goal %s ETA: %s",
			formatShortNumber(durAmount or 0),
			string.lower(tokenDurationUnit),
			formatShortNumber(projectedTokens),
			formatShortNumber(goalVal),
			goalEtaStr
		)
	else
		tokenResultLbl.Text = string.format(
			"Estimated Tokens in %s %s: +%s Tokens (Total: %s)",
			formatShortNumber(durAmount or 0),
			string.lower(tokenDurationUnit),
			formatShortNumber(projectedTokens),
			formatShortNumber(curTokens + projectedTokens)
		)
	end
end

tokenUnitBtn.MouseButton1Click:Connect(function()
	local idx = 1
	for i, u in ipairs(DUR_UNITS) do
		if u == tokenDurationUnit then
			idx = i
			break
		end
	end
	tokenDurationUnit = DUR_UNITS[(idx % #DUR_UNITS) + 1]
	tokenUnitBtn.Text = DUR_LABELS[tokenDurationUnit]
	refreshTokenEstimator()
	pushLog("Token Time Unit -> " .. tokenUnitBtn.Text)
end)

tokenCalcBtn.MouseButton1Click:Connect(function()
	tokenPerMinText = tokenRateBox.Text
	tokenDurationText = tokenDurBox.Text
	tokenGoalTargetText = tokenGoalBox.Text
	refreshTokenEstimator()
	pushLog("Token Estimator calculated")
end)

tokenRateBox.FocusLost:Connect(function(enter)
	tokenPerMinText = tokenRateBox.Text
	refreshTokenEstimator()
	if enter then pushLog("Tokens/Min -> " .. tostring(tokenPerMinText)) end
end)

tokenDurBox.FocusLost:Connect(function(enter)
	tokenDurationText = tokenDurBox.Text
	refreshTokenEstimator()
	if enter then pushLog("Token Duration -> " .. tostring(tokenDurationText)) end
end)

tokenGoalBox.FocusLost:Connect(function(enter)
	tokenGoalTargetText = tokenGoalBox.Text
	refreshTokenEstimator()
	if enter then pushLog("Token Goal -> " .. tostring(tokenGoalTargetText)) end
end)

statFarmToggleBtn.MouseButton1Click:Connect(function()
	statFarmEnabled = not statFarmEnabled
	statFarmToggleBtn.Text = statFarmEnabled and "ON" or "OFF"
	tween(statFarmToggleBtn, TWEEN_FAST, { BackgroundColor3 = statFarmEnabled and C.pillOn or C.btnIdle })
	local opt = getSelectedStatOption()
	statStatusLbl.Text = opt.Name .. (statFarmEnabled and " (ON)" or " (OFF)")
	pushLog("Auto Farm Stats: " .. (statFarmEnabled and "ON" or "OFF"))
	if statFarmEnabled then
		applySelectedStat(true)
	end
end)

--// 6. WIKI PAGE
local wikiPage = pages["Wiki"]

local wikiSearchBox = makeInstance("TextBox", {
	LayoutOrder = 1,
	Size = UDim2.new(1, 0, 0, 32),
	BackgroundColor3 = C.card,
	Text = "",
	PlaceholderText = "Search spots, stats, NPCs, or features...",
	TextColor3 = C.text,
	PlaceholderColor3 = C.sub,
	TextSize = 11,
	Font = Enum.Font.Gotham,
	ClearTextOnFocus = false,
}, wikiPage)
sphere(wikiSearchBox)
border(wikiSearchBox)

local wikiEntriesHolder = makeInstance("Frame", {
	LayoutOrder = 2,
	Size = UDim2.new(1, 0, 0, 120),
	BackgroundTransparency = 1,
}, wikiPage)

makeInstance("UIListLayout", {
	Padding = UDim.new(0, 6),
	SortOrder = Enum.SortOrder.LayoutOrder,
}, wikiEntriesHolder)

local WIKI_ITEMS = {
	{ Title = "Fist Strength (" .. CONFIG.FS_TOOL_NAME .. ")", Meta = "Stone (408, 272, 984) • Crystal (-2276, 1943, 1058) • 1B FS • 100B FS • 10T FS" },
	{ Title = "Body Toughness Spots",                          Meta = "100 BT • 10K BT • 100K BT • 1M BT • 10M BT • 1B BT • 100B BT • 10T BT" },
	{ Title = "Psychic (" .. CONFIG.PSY_TOOL_NAME .. ")",     Meta = "1M PSY (-2528, 5486, -537) • 1B PSY • 1T PSY • 1QA PSY" },
	{ Title = "Separated Stat & Token Estimators",            Meta = "Stat estimator tracks per-tick/interval gains; Token estimator multiplies tokens/min by min/hr/day" },
	{ Title = "Special Locations",                            Meta = "Stone • Blue Crystal • Blue Star 1B • Green Star 100B • Red Star 10T" },
	{ Title = "NPC Targets & Spots",                          Meta = "Bully • Gangster • Crusher • Scarface • The Bolt • Primal" },
	{ Title = "Auto Bring + Sphere Punch",                    Meta = "Pulls living NPCs in front of you & fires { 'Skill_SpherePunch', aimVec }" },
	{ Title = "Return & Re-Equip on Death",                   Meta = "Returns to last spot and re-equips grinding tool after respawn" },
}

local function rebuildWikiList(filterText)
	for _, child in ipairs(wikiEntriesHolder:GetChildren()) do
		if child:IsA("Frame") then
			child:Destroy()
		end
	end
	local q = string.lower(filterText or "")
	local count = 0
	for i, entry in ipairs(WIKI_ITEMS) do
		local hay = string.lower(entry.Title .. " " .. entry.Meta)
		if q == "" or string.find(hay, q, 1, true) then
			count += 1
			local row = makeInstance("Frame", {
				LayoutOrder = i,
				Size = UDim2.new(1, 0, 0, 48),
				BackgroundColor3 = C.card,
				BackgroundTransparency = 0.08,
				BorderSizePixel = 0,
			}, wikiEntriesHolder)
			round(row, 14)
			border(row, C.stroke, 1, 0.55)

			makeInstance("TextLabel", {
				Position = UDim2.fromOffset(14, 5),
				Size = UDim2.new(1, -28, 0, 16),
				BackgroundTransparency = 1,
				Text = entry.Title,
				TextColor3 = C.text,
				TextSize = 12,
				Font = Enum.Font.GothamBold,
				TextXAlignment = Enum.TextXAlignment.Left,
				TextTruncate = Enum.TextTruncate.AtEnd,
			}, row)

			makeInstance("TextLabel", {
				Position = UDim2.fromOffset(14, 22),
				Size = UDim2.new(1, -28, 0, 22),
				BackgroundTransparency = 1,
				Text = entry.Meta,
				TextColor3 = C.sub,
				TextSize = 10,
				Font = Enum.Font.Gotham,
				TextXAlignment = Enum.TextXAlignment.Left,
				TextWrapped = true,
			}, row)
		end
	end
	wikiEntriesHolder.Size = UDim2.new(1, 0, 0, math.max(52, count * 54))
end

wikiSearchBox:GetPropertyChangedSignal("Text"):Connect(function()
	rebuildWikiList(wikiSearchBox.Text)
end)
task.defer(function()
	rebuildWikiList("")
end)

--// 7. LOGS PAGE
local logsPage = pages["Logs"]

local logsCard = makeInstance("Frame", {
	LayoutOrder = 1,
	Size = UDim2.new(1, 0, 0, 210),
	BackgroundColor3 = C.card,
	BackgroundTransparency = 0.08,
	BorderSizePixel = 0,
}, logsPage)
round(logsCard, 16)
border(logsCard)

local clearLogsBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -12, 0, 10),
	Size = UDim2.fromOffset(66, 22),
	BackgroundColor3 = C.btnIdle,
	AutoButtonColor = false,
	Text = "Clear",
	TextColor3 = C.text,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
}, logsCard)
sphere(clearLogsBtn)
border(clearLogsBtn)
applyButtonHover(clearLogsBtn)

logListHolder = makeInstance("Frame", {
	Position = UDim2.fromOffset(12, 38),
	Size = UDim2.new(1, -24, 1, -46),
	BackgroundTransparency = 1,
}, logsCard)

makeInstance("UIListLayout", {
	Padding = UDim.new(0, 4),
	SortOrder = Enum.SortOrder.LayoutOrder,
}, logListHolder)

clearLogsBtn.MouseButton1Click:Connect(function()
	table.clear(logEntries)
	refreshLogsUI()
end)

pushLog("RYU UI ready")

--// 8. SETTINGS PAGE
local settingsPage = pages["Settings"]

makeToggleRow(
	settingsPage,
	1,
	"FPS",
	"Show FPS",
	"Displays your FPS near the top-right corner.",
	CONFIG.SHOW_FPS_ENABLED,
	function(val)
		CONFIG.SHOW_FPS_ENABLED = val
		fpsLbl.Visible = val
		pushLog("Show FPS: " .. (val and "ON" or "OFF"))
	end
)

makeToggleRow(
	settingsPage,
	2,
	"AFK",
	"Anti AFK",
	"Prevents idle disconnects after 20 minutes.",
	CONFIG.ANTI_AFK_ENABLED,
	function(val)
		CONFIG.ANTI_AFK_ENABLED = val
		pushLog("Anti AFK: " .. (val and "ON" or "OFF"))
	end
)

local _, setSettingsAutoExec = makeToggleRow(
	settingsPage,
	3,
	"⚡",
	"Auto Execute",
	"Queues auto-execution support across teleports when supported by your executor.",
	CONFIG.AUTO_EXECUTE_ENABLED,
	function(val)
		setAutoExecuteState(val, false)
	end
)
table.insert(autoExecSetters, setSettingsAutoExec)

makeToggleRow(
	settingsPage,
	4,
	"👁",
	"Hide Name",
	"Hides your display name locally on your screen.",
	CONFIG.HIDE_NAME_ENABLED,
	function(val)
		CONFIG.HIDE_NAME_ENABLED = val
		watchCharacterForNameSync(player.Character)
		pushLog("Hide Name: " .. (val and "ON" or "OFF"))
	end
)

local fakeRow = makeInstance("Frame", {
	LayoutOrder = 5,
	Size = UDim2.new(1, 0, 0, 86),
	BackgroundColor3 = C.card,
	BackgroundTransparency = 0.08,
	BorderSizePixel = 0,
}, settingsPage)
round(fakeRow, 16)
border(fakeRow)

makeInstance("TextLabel", {
	Position = UDim2.fromOffset(14, 9),
	Size = UDim2.new(1, -28, 0, 16),
	BackgroundTransparency = 1,
	Text = "Fake Username",
	TextColor3 = C.text,
	TextSize = 12,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
}, fakeRow)

local fakeBox = makeInstance("TextBox", {
	Position = UDim2.fromOffset(14, 30),
	Size = UDim2.new(1, -156, 0, 30),
	BackgroundColor3 = C.cardAlt,
	Text = "",
	PlaceholderText = "Enter fake name...",
	TextColor3 = C.text,
	PlaceholderColor3 = C.sub,
	TextSize = 11,
	Font = Enum.Font.Gotham,
	ClearTextOnFocus = false,
}, fakeRow)
sphere(fakeBox)
border(fakeBox)

local applyFakeBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -82, 0, 30),
	Size = UDim2.fromOffset(64, 30),
	BackgroundColor3 = C.btnActive,
	AutoButtonColor = false,
	Text = "Apply",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
}, fakeRow)
sphere(applyFakeBtn)
border(applyFakeBtn)

local resetFakeBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -12, 0, 30),
	Size = UDim2.fromOffset(64, 30),
	BackgroundColor3 = C.btnIdle,
	AutoButtonColor = false,
	Text = "Reset",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
}, fakeRow)
sphere(resetFakeBtn)
border(resetFakeBtn)
applyButtonHover(resetFakeBtn)

local function applyFakeName()
	CONFIG.FAKE_USERNAME = fakeBox.Text or ""
	watchCharacterForNameSync(player.Character)
	pushLog(CONFIG.FAKE_USERNAME ~= "" and ("Fake Name -> " .. CONFIG.FAKE_USERNAME) or "Fake Name cleared")
end

applyFakeBtn.MouseButton1Click:Connect(applyFakeName)
fakeBox.FocusLost:Connect(function(enter)
	if enter then applyFakeName() end
end)
resetFakeBtn.MouseButton1Click:Connect(function()
	fakeBox.Text = ""
	CONFIG.FAKE_USERNAME = ""
	watchCharacterForNameSync(player.Character)
	pushLog("Fake Name reset")
end)

local function getServerPlayerOptions()
	local list = {}
	for _, plr in ipairs(Players:GetPlayers()) do
		if plr ~= player then
			table.insert(list, {
				Name = plr.DisplayName .. " (@" .. plr.Name .. ")",
				Player = plr,
				UserId = plr.UserId,
			})
		end
	end
	if #list == 0 then
		table.insert(list, {
			Name = "No other players",
			Player = nil,
			UserId = nil,
		})
	end
	return list
end

local _, _, getSelectedServerPlayer = makeSearchDropdownRow(
	settingsPage,
	6,
	"👤",
	"Copy Character",
	"Select a player in the server and copy their character appearance.",
	getServerPlayerOptions,
	1,
	function(_, item)
		if item and item.UserId then
			applyCharacterFromUserId(item.UserId, item.Name, item.Player)
		end
	end
)

local copyActionRow = makeInstance("Frame", {
	LayoutOrder = 7,
	Size = UDim2.new(1, 0, 0, 44),
	BackgroundColor3 = C.card,
	BackgroundTransparency = 0.08,
	BorderSizePixel = 0,
}, settingsPage)
round(copyActionRow, 14)
border(copyActionRow)

local copyNowBtn = makeInstance("TextButton", {
	Position = UDim2.fromOffset(10, 7),
	Size = UDim2.new(0.5, -14, 0, 30),
	BackgroundColor3 = C.btnActive,
	AutoButtonColor = false,
	Text = "Copy Selected Player",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
}, copyActionRow)
sphere(copyNowBtn)
border(copyNowBtn)

local restoreCharBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0),
	Position = UDim2.new(1, -10, 0, 7),
	Size = UDim2.new(0.5, -14, 0, 30),
	BackgroundColor3 = C.btnIdle,
	AutoButtonColor = false,
	Text = "Reset Character",
	TextColor3 = C.text,
	TextSize = 11,
	Font = Enum.Font.GothamBold,
}, copyActionRow)
sphere(restoreCharBtn)
border(restoreCharBtn)
applyButtonHover(restoreCharBtn)

copyNowBtn.MouseButton1Click:Connect(function()
	local chosen = getSelectedServerPlayer()
	if chosen and chosen.UserId then
		applyCharacterFromUserId(chosen.UserId, chosen.Name, chosen.Player)
	else
		pushLog("No valid player selected to copy")
	end
end)

restoreCharBtn.MouseButton1Click:Connect(restoreOriginalCharacter)

local miniRow = makeInstance("Frame", {
	LayoutOrder = 8,
	Size = UDim2.new(1, 0, 0, 62),
	BackgroundColor3 = C.card,
	BackgroundTransparency = 0.08,
	BorderSizePixel = 0,
}, settingsPage)
round(miniRow, 16)
border(miniRow)
makeBadge(miniRow, "◉", C.text)

makeInstance("TextLabel", {
	Position = UDim2.fromOffset(52, 9),
	Size = UDim2.new(1, -130, 0, 18),
	BackgroundTransparency = 1,
	Text = "Mini Bubble",
	TextColor3 = C.text,
	TextSize = 13,
	Font = Enum.Font.GothamBold,
	TextXAlignment = Enum.TextXAlignment.Left,
}, miniRow)

makeInstance("TextLabel", {
	Position = UDim2.fromOffset(52, 27),
	Size = UDim2.new(1, -130, 0, 24),
	BackgroundTransparency = 1,
	Text = "Collapse into the compact RYU bubble.",
	TextColor3 = C.sub,
	TextSize = 10,
	Font = Enum.Font.Gotham,
	TextXAlignment = Enum.TextXAlignment.Left,
}, miniRow)

local runMiniBtn = makeInstance("TextButton", {
	AnchorPoint = Vector2.new(1, 0.5),
	Position = UDim2.new(1, -12, 0.5, 0),
	Size = UDim2.fromOffset(64, 28),
	BackgroundColor3 = C.btnIdle,
	AutoButtonColor = false,
	Text = "Minimize",
	TextColor3 = C.text,
	TextSize = 10,
	Font = Enum.Font.GothamBold,
}, miniRow)
sphere(runMiniBtn)
border(runMiniBtn)
applyButtonHover(runMiniBtn)
runMiniBtn.MouseButton1Click:Connect(minimizeWindowSmooth)

--// Optimized Living NPC Cache & Auto Bring Helpers
local function getNPCRootPart(model)
	return model:FindFirstChild("HumanoidRootPart")
		or model:FindFirstChild("Torso")
		or model:FindFirstChild("UpperTorso")
		or model:FindFirstChild("Head")
		or model.PrimaryPart
end

local function tryIndexNPCModel(model)
	if not model or not model:IsA("Model") or model == player.Character then return end
	if npcCacheSet[model] then return end
	if Players:GetPlayerFromCharacter(model) ~= nil then return end

	local hum = model:FindFirstChildOfClass("Humanoid")
	if not hum then return end
	local root = getNPCRootPart(model)
	if not root then return end

	npcCacheSet[model] = true
	table.insert(npcCache, {
		Model = model,
		Hum = hum,
		Root = root,
		LowerName = string.lower(model.Name),
	})
end

local function rebuildNPCCache(force)
	local now = os.clock()
	if not force and (now - lastCacheRebuildTime) < CONFIG.NPC_CACHE_REFRESH then
		return
	end
	lastCacheRebuildTime = now

	table.clear(npcCache)
	table.clear(npcCacheSet)

	for _, child in ipairs(workspace:GetChildren()) do
		if child:IsA("Model") then
			tryIndexNPCModel(child)
		elseif child:IsA("Folder") then
			for _, sub in ipairs(child:GetChildren()) do
				if sub:IsA("Model") then
					tryIndexNPCModel(sub)
				end
			end
		end
	end
end

workspace.DescendantAdded:Connect(function(desc)
	if desc:IsA("Humanoid") and desc.Parent and desc.Parent:IsA("Model") then
		task.defer(tryIndexNPCModel, desc.Parent)
	end
end)

local function collectLivingNPCs(fromPos, preferredName, onlyPreferred)
	rebuildNPCCache(false)
	local prefLower = string.lower(preferredName or "")
	local matches = {}
	local writeIdx = 1

	for i = 1, #npcCache do
		local entry = npcCache[i]
		local model = entry.Model
		local hum = entry.Hum
		local root = entry.Root

		if model and model.Parent and hum and hum.Parent and hum.Health > 0 and root and root.Parent then
			npcCache[writeIdx] = entry
			writeIdx += 1

			local dist = (root.Position - fromPos).Magnitude
			if dist <= CONFIG.MAX_NPC_RANGE then
				local nameMatches = (prefLower == "") or string.find(entry.LowerName, prefLower, 1, true) ~= nil
				if not onlyPreferred or nameMatches then
					table.insert(matches, {
						Model = model,
						Hum = hum,
						Root = root,
						Dist = dist,
						IsPreferred = nameMatches,
					})
				end
			end
		else
			npcCacheSet[model] = nil
		end
	end

	for i = writeIdx, #npcCache do
		npcCache[i] = nil
	end

	table.sort(matches, function(a, b)
		if a.IsPreferred ~= b.IsPreferred then
			return a.IsPreferred
		end
		return a.Dist < b.Dist
	end)

	return matches
end

local function scanNearestLivingNPC(fromPos, preferredName)
	local list = collectLivingNPCs(fromPos, preferredName, false)
	local first = list[1]
	return first and first.Model or nil, first and first.Root or nil
end

local function bringNearbyNPCs(hrp, preferredName)
	if not (npcFarmEnabled and bringNpcActive and hrp and hrp.Parent) then return 0 end

	local candidates = collectLivingNPCs(hrp.Position, preferredName, bringOnlySelected)
	if #candidates == 0 then return 0 end

	local forward = hrp.CFrame.LookVector
	local flatForward = Vector3.new(forward.X, 0, forward.Z)
	if flatForward.Magnitude < 0.05 then
		flatForward = Vector3.new(0, 0, -1)
	else
		flatForward = flatForward.Unit
	end

	local rightVec = Vector3.new(-flatForward.Z, 0, flatForward.X)
	local bringCenter = hrp.Position + (flatForward * CONFIG.BRING_DISTANCE)
	local maxPull = math.min(#candidates, CONFIG.BRING_MAX_COUNT)
	local broughtCount = 0

	for idx = 1, maxPull do
		local entry = candidates[idx]
		local model = entry.Model
		local hum = entry.Hum
		if model.Parent and hum and hum.Health > 0 then
			local spread = ((idx - 1) - ((maxPull - 1) * 0.5)) * 2.5
			local destPos = bringCenter + (rightVec * spread)
			local destCFrame = CFrame.lookAt(destPos, Vector3.new(hrp.Position.X, destPos.Y, hrp.Position.Z))

			pcall(function()
				if entry.Root and entry.Root.Parent then
					entry.Root.AssemblyLinearVelocity = Vector3.zero
					entry.Root.AssemblyAngularVelocity = Vector3.zero
				end
				model:PivotTo(destCFrame)
			end)
			broughtCount += 1
		end
	end

	return broughtCount
end

local function getLivingTargetNPC(fromPos, preferredName)
	local now = os.clock()
	local hum = cachedTargetModel and cachedTargetModel:FindFirstChildOfClass("Humanoid")
	local stillAliveAndValid = cachedTargetModel
		and cachedTargetModel.Parent
		and cachedTargetPart
		and cachedTargetPart.Parent
		and hum
		and hum.Health > 0
		and (cachedTargetPart.Position - fromPos).Magnitude <= CONFIG.MAX_NPC_RANGE

	if not stillAliveAndValid then
		cachedTargetModel = nil
		cachedTargetPart = nil
	end

	if not stillAliveAndValid or (now - lastNpcScanTime) >= CONFIG.NPC_SCAN_INTERVAL then
		lastNpcScanTime = now
		cachedTargetModel, cachedTargetPart = scanNearestLivingNPC(fromPos, preferredName)
	end

	return cachedTargetModel, cachedTargetPart
end

local function getSphereRemote()
	local now = os.clock()
	if cachedRemoteEvent and cachedRemoteEvent.Parent then
		return cachedRemoteEvent
	end
	if (now - lastRemoteLookupTime) >= 2.0 then
		lastRemoteLookupTime = now
		local direct = ReplicatedStorage:FindFirstChild("RemoteEvent")
		if direct and direct:IsA("RemoteEvent") then
			cachedRemoteEvent = direct
			return cachedRemoteEvent
		end
		for _, child in ipairs(ReplicatedStorage:GetChildren()) do
			if child:IsA("RemoteEvent") and string.find(string.lower(child.Name), "remote", 1, true) then
				cachedRemoteEvent = child
				return cachedRemoteEvent
			end
		end
	end
	return nil
end

local function fireSpherePunch(targetPos)
	local remote = getSphereRemote()
	if not remote then return end

	local aimVec = CONFIG.USE_FIXED_SPHERE_POS and CONFIG.FIXED_SPHERE_POS or targetPos
	pcall(function()
		remote:FireServer({ "Skill_SpherePunch", aimVec })
	end)
end

local STAT_DETECT_ORDER = { "FS", "BT", "PSY", "MS", "JF", "TOKENS" }

local fpsAccum, fpsFrames, bringAccum, toolAccum, statTrackAccum = 0, 0, 0, 0, 0
RunService.Heartbeat:Connect(function(dt)
	if CONFIG.SHOW_FPS_ENABLED then
		fpsAccum += dt
		fpsFrames += 1
		if fpsAccum >= 0.6 then
			fpsLbl.Text = string.format("FPS: %d", math.floor(fpsFrames / fpsAccum + 0.5))
			fpsAccum = 0
			fpsFrames = 0
		end
	end

	statTrackAccum += dt
	if statTrackAccum >= 0.35 then
		statTrackAccum = 0
		for _, k in ipairs(STAT_DETECT_ORDER) do
			local gained = updateGainTracker(k, readPlayerStatValue(k))
			if gained and k ~= "TOKENS" then
				detectedActiveStatKey = k
			end
		end
		if activePageKey == "Auto Farm Stats" then
			refreshStatEstimator()
			refreshTokenEstimator()
		end
	end

	if statFarmEnabled then
		toolAccum += dt
		if toolAccum >= 0.65 then
			toolAccum = 0
			local opt = getSelectedStatOption()
			equipTrainingToolForCategory(opt.Category)
		end
	end

	if not npcFarmEnabled then return end

	local char = player.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	local hrp = char and char:FindFirstChild("HumanoidRootPart")
	if not (hum and hrp and hum.Health > 0) then return end

	local spot = getSelectedNpcSpot()

	local pulled = 0
	if bringNpcActive then
		bringAccum += dt
		if bringAccum >= CONFIG.BRING_INTERVAL then
			bringAccum = 0
			pulled = bringNearbyNPCs(hrp, spot.Name)
		end
	end

	local targetModel, targetPart = getLivingTargetNPC(hrp.Position, spot.Name)
	if targetModel and targetPart then
		local bringSuffix = bringNpcActive and (" • Bringing (" .. tostring(pulled) .. ")") or ""
		npcTargetStatus.Text = "Target: " .. targetModel.Name .. " (Alive)" .. bringSuffix
	else
		npcTargetStatus.Text = "Target: " .. spot.Name .. " (Waiting for respawn...)"
	end
end)

task.spawn(function()
	local lastFire = 0
	local effectiveDelay = math.max(0.24, CONFIG.SKILL_DELAY)
	while gui.Parent do
		if npcFarmEnabled and spherePunchActive and (os.clock() - lastFire) >= effectiveDelay then
			local char = player.Character
			local hum = char and char:FindFirstChildOfClass("Humanoid")
			local hrp = char and char:FindFirstChild("HumanoidRootPart")
			if hum and hrp and hum.Health > 0 then
				local spot = getSelectedNpcSpot()
				local targetModel, targetPart = getLivingTargetNPC(hrp.Position, spot.Name)
				local targetHum = targetModel and targetModel:FindFirstChildOfClass("Humanoid")
				if targetModel and targetPart and targetHum and targetHum.Health > 0 then
					lastFire = os.clock()
					fireSpherePunch(targetPart.Position)
				end
			end
		end
		task.wait(0.08)
	end
end)
