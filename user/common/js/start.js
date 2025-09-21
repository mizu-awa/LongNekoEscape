window.onload = function()
{
	var eventArray = [
		function(){ showTextNameBox("ぼく","ベランダに閉じ込められてしまった……"); },
		function(){ showTextNameBox("ぼく","部屋に戻りたいけど、<br>どうしたらいいだろう"); },
		function(){ showTextNameBox("ぼく","持っているのはせいぜい……"); },
		function(){
			showTextNameBox("ぼく","スマホと"); 
			getItem("phone_off");
			openItemWindow("phone_off");
		},
		function(){
			showTextNameBox("ぼく","栄養ドリンクと");
			getItem("bin");
			openItemWindow("bin");
		},
		function(){
			showTextNameBox("ぼく","自分自身くらいだ");
			getItem("my");
			openItemWindow("my");
		},
		function()
		{
			closeItemWindow();
			deleteTextBox();
		}
	]
	sequenceEvent( eventArray );
}
