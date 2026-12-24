# dctw

與 Discord 台灣（DiscordTW）列表服務相關的指令。

## 指令

### /dctw bump-bot

為機器人置頂以提升曝光度。

使用方式：

/dctw bump-bot <機器人> [key]

參數：

* `<機器人>`：要置頂的機器人，可使用 ID
* `[key]`：手動帶入 API Key

### /dctw auto-bump-bots

自動管理定期置頂機器人的設定。

使用方式：

/dctw auto-bump-bots <動作> [機器人] [時間]

參數：

* `<動作>`：要執行的管理動作
* `[機器人]`：要設定的機器人，可使用 ID
* `[時間]`：幾點自動置頂（1–24）

### /dctw bump-server

為伺服器置頂以提升曝光度。

使用方式：

/dctw bump-server [key]

參數：

* `[key]`：手動帶入 API Key

### /dctw vote-bot

為機器人投票以支持其開發。

使用方式：

/dctw vote-bot <機器人> [key]

參數：

* `<機器人>`：要投票的機器人，可使用 ID
* `[key]`：手動帶入 API Key

### /dctw vote-server

為指定伺服器投票以支持其社群。

使用方式：

/dctw vote-server <伺服器> [key]

參數：

* `<伺服器>`：要投票的伺服器，可使用 ID
* `[key]`：手動帶入 API Key

### /dctw manage-key

設定並管理服務使用的 API 金鑰。

使用方式：

/dctw manage-key <動作> [key]

參數：

* `<動作>`：要執行的金鑰管理動作
* `[key]`：API Key

## 注意事項

* 部分指令需要先在列表服務取得 API 金鑰，並以 `/dctw manage-key` 設定。
