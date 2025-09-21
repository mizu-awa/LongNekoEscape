var phone_off =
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
			showTextNameBox("ぼく","電源がついた！");
			getItem("phone_on");
			openItemWindow("phone_on");
			selectItem("phone_on");
			returnItem("phone_off");
		},
		ondbclick: function()
		{
			
		},
	},

}
