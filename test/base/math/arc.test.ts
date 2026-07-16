/*
    Copyright (c) 2026 Alethea Katherine Flowers.
    Published under the standard MIT License.
    Full text available at: https://opensource.org/licenses/MIT
*/

import { assert } from "chai";
import { Vec2, Arc } from "../../../src/base/math";

suite("base.math.Arc", function () {
    test("from_three_points() basic", function () {
        // Simple 90-degree arc from (1, 0) to (0, 1) passing through (sqrt(0.5), sqrt(0.5))
        const start = new Vec2(1, 0);
        const mid = new Vec2(Math.SQRT1_2, Math.SQRT1_2);
        const end = new Vec2(0, 1);
        const arc = Arc.from_three_points(start, mid, end);
        
        assert.closeTo(arc.center.x, 0, 1e-6);
        assert.closeTo(arc.center.y, 0, 1e-6);
        assert.closeTo(arc.radius, 1, 1e-6);
    });

    test("from_three_points() 360 degree circle (start equals end)", function () {
        const start = new Vec2(1, 0);
        const mid = new Vec2(-1, 0);
        const end = new Vec2(1, 0); // same as start
        const arc = Arc.from_three_points(start, mid, end);
        
        assert.closeTo(arc.center.x, 0, 1e-6);
        assert.closeTo(arc.center.y, 0, 1e-6);
        assert.closeTo(arc.radius, 1, 1e-6);
    });

    test("from_three_points() collinear points fallback", function () {
        const start = new Vec2(0, 0);
        const mid = new Vec2(1, 1);
        const end = new Vec2(2, 2);
        const arc = Arc.from_three_points(start, mid, end);
        
        // Collinear fallback should return center at midpoint of start and end
        assert.closeTo(arc.center.x, 1, 1e-6);
        assert.closeTo(arc.center.y, 1, 1e-6);
    });

    test("from_three_points() degenerate points (start equals mid)", function () {
        const start = new Vec2(0, 0);
        const mid = new Vec2(0, 0);
        const end = new Vec2(2, 0);
        const arc = Arc.from_three_points(start, mid, end);
        
        assert.closeTo(arc.center.x, 1, 1e-6);
        assert.closeTo(arc.center.y, 0, 1e-6);
    });
});
