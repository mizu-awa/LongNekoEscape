var phone_on =
{
	/* 獲得時のイベント？ */
	get: function()
	{
		
	},
	
	/* ウィンドウを開いたときのイベント？ */
	openWindow: function()
	{
		
	},
	
	/* オブジェクトに依存するイベント */
	zentai: {
		/* クリック */
		onclick: function()
		{
			showTextNameBox("ぼく","スマートフォンだ");
		},
		ondbclick: function()
		{
			
		},
	},
	
	button: {
		/* クリック */
		onclick: function()
		{
			showTextNameBox("ぼく","電源がきれた");
			getItem("phone_off");
			openItemWindow("phone_off");
			selectItem("phone_off");
			returnItem("phone_on");
		},
		ondbclick: function()
		{
			
		},
	},
	
	call: {
		/* クリック */
		onclick: function()
		{
			if( getValue("souko") == false )
			{
				if( getValue("callhaha") == false ){
					var eventArray = [
						function()
						{
							showTextNameBox("電話","プルルルル……");
						},
						function()
						{
							showTextNameBox("母","はい、母です");
						},
						function()
						{
							showTextNameBox("ぼく","もしもし、息子です");
						},
						function()
						{
							showTextNameBox("母","何用だ？");
						},
						function()
						{
							showTextNameBox("ぼく","ベランダから部屋に入れなくなりました");
						},
						function()
						{
							showTextNameBox("母","仕事中なので後にしてください<br>以上");
						},
						function()
						{
							showTextNameBox("ぼく","電話を切られてしまった……");
						},
					];
					setValue("callhaha",true);
					sequenceEvent(eventArray);
				}
				else
				{
					showTextNameBox("ぼく","母は仕事中らしいし、電話はやめておこう");
				}
			}
			else
			{
				var eventArray = [
					function()
					{
						showTextNameBox("電話","プルルルル……");
					},
					function()
					{
						showTextNameBox("母","はい、母です");
					},
					function()
					{
						showTextNameBox("ぼく","もしもし、息子です<br>お忙しいところ失礼します");
					},
					function()
					{
						showTextNameBox("母","手短にどうぞ");
					},
					function()
					{
						showTextNameBox("ぼく","倉庫の鍵の行方を<br>ご存じではないでしょうか？");
					},
					function()
					{
						showTextNameBox("母","庭に埋めてある");
					},
					function()
					{
						showTextNameBox("ぼく","庭！？");
					},
					function()
					{
						showTextNameBox("電話","プッ<br>ツーツーツー……");
					},
					function()
					{
						showTextNameBox("ぼく","電話を切られてしまった……");
					},
					function()
					{
						setValue("call","true");
						closeItemWindow();
						deleteTextBox();
						discardItem("phone_on");
					}
				];
				sequenceEvent(eventArray);
			}
		},
		ondbclick: function()
		{
			
		},
	},

}
