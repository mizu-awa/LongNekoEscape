var scene_front_left =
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
		moveScene("scene_left");
		
	},
	
	/* 右ボタン押下時イベント */
	right: function()
	{
		moveScene("scene_front_right");
	},
	
	
	/* オブジェクトに依存するイベント */
	neko: {
		/* クリック */
		onclick: function()
		{
			if(getValue("neko") == "0"){
				showTextNameBox("ぼく","なんかいる……");
				setValue("neko", getValue("neko") + 1 );
			}
			else if( getValue("binoki") == 1 )
			{
				showTextNameBox("ぼく","……");
				setValue("binoki",getValue("binoki") + 1);
			}
			else{
				showTextNameBox("ぼく","ねこなのか？");
			}
			
		},
		ondbclick: function()
		{
			
		},
	},
	
	mado: {
		/* クリック */
		onclick: function()
		{
			if( getValue("escape") == false )
			{
				showTextNameBox("ぼく","ねこ（？）がつかえて<br>開かない……");
			}
			else
			{
				var eventArray = [
					function(){
						showTextNameBox("ぼく","やった！これで部屋に入れる！");
					},
					function(){
						moveScene("scene_clear");
						deleteTextBox();
					}
				];
				sequenceEvent(eventArray);
			}
			
		},
		ondbclick: function()
		{
			
		},
	},
	
	kagi: {
		/* クリック */
		onclick: function()
		{
			showTextNameBox("ぼく","鍵は開いているようなのだが……");
			
		},
		ondbclick: function()
		{
			
		},
	},
	
	oki: {
		/* クリック */
		onclick: function()
		{
			if( getSelectedItemName() == "mi" )
			{
				if( getValue("miage") == false )
				{
					var eventArray = [
						function()
						{
							changeObjectStatus("scene_front_left","mono","2");
							showTextNameBox("ぼく","果物でねこ（？）をおびきよせよう");
							discardItem("mi");
						},
						function()
						{
							changeObjectStatus("scene_front_left","neko","1");
							showTextNameBox("ぼく","うわっ");
						},
						function()
						{
							changeObjectStatus("scene_front_left","mono","0");
							changeObjectStatus("scene_front_left","neko","0");
							showTextNameBox("ぼく","一瞬で食べられてしまった……");
							setValue("miage",true);
						}
					];
					sequenceEvent( eventArray );
				}
				else
				{
					showTextNameBox("ぼく","果物でおびき寄せても<br>どうせすぐ食べられてしまうだろう");
				}
			}
			else if( ( getSelectedItemName() == "bin" ) && ( getValue("binoki") == 0 ) )
			{
				showTextNameBox("ぼく","栄養ドリンクで<br>ねこ（？）が釣れないかな？");
				changeObjectStatus("scene_front_left","mono","1");
				discardItem("bin");
				setValue("binoki",getValue("binoki") + 1);
			}
			else if( ( getSelectedItemName() == "bin" ) && (getValue("binoki") >= 3) )
			{
				showTextNameBox("ぼく","ねこ（？）は<br>栄養ドリンクには食いつかないみたいだ");
			}
		},
		ondbclick: function()
		{
			
		},
	},
	
	mono: {
		/* クリック */
		onclick: function()
		{
			if( getValue("binoki") == 1 )
			{
				showTextNameBox("ぼく","……");
				setValue("binoki",getValue("binoki") + 1);
			}
			else if( getValue("binoki") >= 2 )
			{
				showTextNameBox("ぼく","まあ栄養ドリンクじゃ釣れないか……");
				setValue("binoki",getValue("binoki") + 1);
				changeObjectStatus("scene_front_left","mono","0");
				getItem("bin");
			}
		},
		ondbclick: function()
		{
			
		},
	},

}
