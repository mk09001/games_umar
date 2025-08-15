const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.scrollto,
		C3.Behaviors.bound,
		C3.Behaviors.Car,
		C3.Behaviors.solid,
		C3.Behaviors.Bullet,
		C3.Behaviors.Rotate,
		C3.Plugins.Shape3D,
		C3.Plugins.Mouse,
		C3.Plugins.TiledBg,
		C3.Behaviors.Anchor,
		C3.Plugins.Mouse.Cnds.OnClick,
		C3.Plugins.Sprite.Acts.Spawn,
		C3.Plugins.Sprite.Acts.SetTowardPosition,
		C3.Plugins.Mouse.Exps.X,
		C3.Plugins.Mouse.Exps.Y,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.Sprite.Exps.X,
		C3.Plugins.Sprite.Exps.Y,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Cnds.Every
	];
};
self.C3_JsPropNameTable = [
	{дорога: 0},
	{СледитьЗа: 0},
	{ОграничитьСценой: 0},
	{Машина: 0},
	{танк: 0},
	{Твердый: 0},
	{Пуля: 0},
	{Поворот: 0},
	{машинка1: 0},
	{машинка2: 0},
	{Твёрдый: 0},
	{"3DФигуры": 0},
	{Спрайт3: 0},
	{Снаряд: 0},
	{Мышь: 0},
	{вражина: 0},
	{"3DФигуры2": 0},
	{Снаряд2: 0},
	{Якорь: 0},
	{ТайловыйФон: 0}
];

self.InstanceType = {
	дорога: class extends self.ISpriteInstance {},
	танк: class extends self.ISpriteInstance {},
	машинка1: class extends self.ISpriteInstance {},
	машинка2: class extends self.ISpriteInstance {},
	_3DФигуры: class extends self.I3DShapeInstance {},
	Спрайт3: class extends self.ISpriteInstance {},
	Снаряд: class extends self.ISpriteInstance {},
	Мышь: class extends self.IInstance {},
	вражина: class extends self.ISpriteInstance {},
	_3DФигуры2: class extends self.I3DShapeInstance {},
	Снаряд2: class extends self.ISpriteInstance {},
	ТайловыйФон: class extends self.ITiledBackgroundInstance {}
}