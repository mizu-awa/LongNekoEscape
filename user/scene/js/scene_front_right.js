var scene_front_right =
{
	/* シーン訪問時のイベント */
	visited: function()
	{
		
	},
	
	/* 上ボタン押下時イベント */
	up: function()
	{
		
	},
	
	/* 下ボタン押下時イベント */
	down: function()
	{
		
	},
	
	/* 左ボタン押下時イベント */
	left: function()
	{
		moveScene("scene_front_left");
		
	},
	
	/* 右ボタン押下時イベント */
	right: function()
	{
		if( getValue("open") == false )
		{
			moveScene("scene_right");
		}
		else
		{
			moveScene("scene_right_open");
		}
	},
	
	
	/* オブジェクトに依存するイベント */
	ana: {
		/* クリック */
		onclick: function()
		{
			if( ( getSelectedItemName() == "my" ) && ( getValue("gokugoku") == "true" ) && ( getValue("call") == "true" ) )
			{
				var eventArray = [
					function(){
						showTextNameBox("ぼく","うおーーー！<br>ざっざっざっざ");
					},
					function(){
						changeObjectStatus("scene_front_right","ana","1");
						showTextNameBox("ぼく","やったー<br>穴が開いたぞ！");
						discardItem("my");
					},
					function(){
						getItem("key");
						showTextBox("鍵を手に入れた");
						openItemWindow("key");
						setValue("hori",true);
					},
					function(){
						closeItemWindow();
						deleteTextBox();
					}
				];
				sequenceEvent( eventArray );
			}
			else if( ( getSelectedItemName() == "my" ) && ( getValue("call") == "true" ) )
			{
				showTextNameBox("ぼく","鍵が埋まってるらしいけど<br>地面が硬くて掘れない");
			}
			else if( (getValue("call") == "true") && ( getValue("hori") == false ) )
			{
				showTextNameBox("ぼく","ここに鍵が埋まっているのか…？");
			}
			
		},
		ondbclick: function()
		{
			moveScene("scene_clear");
		},
	},
	
	mado: {
		/* クリック */
		onclick: function()
		{
			showTextNameBox("ぼく","鍵がかかっているし、<br>ここからは入れなさそうだ");
			
		},
		ondbclick: function()
		{
			
		},
	},

}
