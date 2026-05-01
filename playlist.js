let songs = ["Song 1", "Song 2", "Song 3", "Song 4", "Song 5"];
songs.pop();
console.log(songs)
songs.splice(2,1,"New Hit Song")
console.log(songs)
songs.splice(1,0,"Intro Track" )
console.log(songs)